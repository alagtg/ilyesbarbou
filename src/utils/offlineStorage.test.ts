import test from 'node:test';
import assert from 'node:assert/strict';
import type { CmsEntry } from './cmsContent';
import {
  FIRESTORE_NETWORK_TIMEOUT_MS,
  OFFLINE_CMS_SNAPSHOT_VERSION,
  OFFLINE_CMS_STORAGE_KEY,
  clearOfflineSnapshot,
  countOfflinePortfolioRecords,
  deriveSyncStatus,
  formatStorageBytes,
  formatSyncTimestamp,
  getStoredSnapshotByteSize,
  isFirestoreNetworkUnavailableError,
  loadOfflineSnapshot,
  sanitizeCmsEntriesForStorage,
  saveOfflineSnapshot,
} from './offlineStorage';

test('countOfflinePortfolioRecords sums all portfolio sections accurately', () => {
  const count = countOfflinePortfolioRecords({
    films: [1, 2, 3],
    filmography: [1, 2],
    caseStudies: [1],
    features: [1, 2, 3, 4],
    albums: [1, 2],
    merch: [1],
    clientGroups: [1, 2],
    reels: [1, 2, 3, 4, 5],
  });
  assert.equal(count, 20);
});

function createMemoryStorage(options?: { failSet?: boolean; failRemove?: boolean }): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      if (options?.failRemove) {
        throw new Error('Remove blocked');
      }
      map.delete(key);
    },
    setItem(key: string, value: string) {
      if (options?.failSet) {
        throw new DOMException('Quota exceeded', 'QuotaExceededError');
      }
      map.set(key, value);
    },
  };
}

const SAMPLE_ENTRIES: CmsEntry[] = [
  {
    id: 'films__beb-el-rezk',
    section: 'films',
    targetKey: 'beb-el-rezk',
    operation: 'upsert',
    isPublished: true,
    sortOrder: 10,
    data: { title: 'Beb El Rezk', year: '2024' },
    dataFr: { title: 'Beb El Rezk', year: '2024' },
    updatedBy: 'uid-1',
    updatedAt: { seconds: 1700000000, nanoseconds: 0 },
  },
];

test('sanitizeCmsEntriesForStorage strips non-serializable Firestore timestamps, excludes unpublished drafts, and preserves core CMS fields', () => {
  const mixed: CmsEntry[] = [
    ...SAMPLE_ENTRIES,
    {
      ...SAMPLE_ENTRIES[0],
      id: 'films__private-draft',
      targetKey: 'private-draft',
      isPublished: false,
    },
  ];
  const cleaned = sanitizeCmsEntriesForStorage(mixed);
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].id, 'films__beb-el-rezk');
  assert.equal(cleaned[0].section, 'films');
  assert.equal(cleaned[0].updatedAt, undefined);
  assert.deepEqual(cleaned[0].data, { title: 'Beb El Rezk', year: '2024' });
});

test('saveOfflineSnapshot, loadOfflineSnapshot, getStoredSnapshotByteSize, and clearOfflineSnapshot work end-to-end', () => {
  const storage = createMemoryStorage();
  assert.equal(loadOfflineSnapshot(storage), null);
  assert.equal(getStoredSnapshotByteSize(storage), 0);

  const saveRes = saveOfflineSnapshot(
    {
      entries: SAMPLE_ENTRIES,
      syncedAt: 1733900000000,
      pendingCount: 2,
    },
    storage
  );
  assert.equal(saveRes.ok, true);
  assert.ok(saveRes.bytes > 0);
  assert.equal(getStoredSnapshotByteSize(storage), saveRes.bytes);

  const loaded = loadOfflineSnapshot(storage);
  assert.ok(loaded);
  assert.equal(loaded.version, OFFLINE_CMS_SNAPSHOT_VERSION);
  assert.equal(loaded.syncedAt, 1733900000000);
  assert.equal(loaded.pendingCount, 2);
  assert.equal(loaded.entries.length, 1);
  assert.equal(loaded.entries[0].targetKey, 'beb-el-rezk');

  assert.equal(clearOfflineSnapshot(storage), true);
  assert.equal(loadOfflineSnapshot(storage), null);
});

test('loadOfflineSnapshot handles corrupt JSON, wrong version, and invalid entries gracefully', () => {
  const storage = createMemoryStorage();
  storage.setItem(OFFLINE_CMS_STORAGE_KEY, '{not-valid-json');
  assert.equal(loadOfflineSnapshot(storage), null);

  storage.setItem(
    OFFLINE_CMS_STORAGE_KEY,
    JSON.stringify({ version: 99, entries: SAMPLE_ENTRIES, syncedAt: 123 })
  );
  assert.equal(loadOfflineSnapshot(storage), null);

  storage.setItem(
    OFFLINE_CMS_STORAGE_KEY,
    JSON.stringify({
      version: OFFLINE_CMS_SNAPSHOT_VERSION,
      syncedAt: 5000,
      pendingCount: -3,
      entries: [
        SAMPLE_ENTRIES[0],
        { id: '', section: 'invalid_sec' },
        null,
      ],
    })
  );
  const recovered = loadOfflineSnapshot(storage);
  assert.ok(recovered);
  assert.equal(recovered.entries.length, 1);
  assert.equal(recovered.pendingCount, 0);
});

test('saveOfflineSnapshot reports QuotaExceededError cleanly without throwing', () => {
  const failingStorage = createMemoryStorage({ failSet: true });
  const res = saveOfflineSnapshot({ entries: SAMPLE_ENTRIES, syncedAt: 1000 }, failingStorage);
  assert.equal(res.ok, false);
  assert.ok(res.bytes > 0);
  assert.ok(res.error?.includes('Quota'));
});

test('deriveSyncStatus prioritizes syncing, offline, pending, and error states deterministically', () => {
  assert.equal(
    deriveSyncStatus({ isOnline: true, isSyncing: true, pendingSyncCount: 0, syncError: null }),
    'syncing'
  );
  assert.equal(
    deriveSyncStatus({ isOnline: false, isSyncing: true, pendingSyncCount: 0, syncError: null }),
    'offline'
  );
  assert.equal(
    deriveSyncStatus({ isOnline: false, isSyncing: false, pendingSyncCount: 2, syncError: null }),
    'pending'
  );
  assert.equal(
    deriveSyncStatus({ isOnline: true, isSyncing: false, pendingSyncCount: 1, syncError: null }),
    'pending'
  );
  assert.equal(
    deriveSyncStatus({
      isOnline: true,
      isSyncing: false,
      pendingSyncCount: 0,
      syncError: 'Network failure',
    }),
    'error'
  );
  assert.equal(
    deriveSyncStatus({ isOnline: true, isSyncing: false, pendingSyncCount: 0, syncError: null }),
    'synced'
  );
});

test('formatStorageBytes and formatSyncTimestamp produce localized EN and FR labels', () => {
  assert.equal(formatStorageBytes(null, 'en'), '—');
  assert.equal(formatStorageBytes(512, 'en'), '512 B');
  assert.equal(formatStorageBytes(512, 'fr'), '512 o');
  assert.equal(formatStorageBytes(2048, 'en'), '2.00 KB');
  assert.equal(formatStorageBytes(2048, 'fr'), '2.00 Ko');
  assert.equal(formatStorageBytes(5 * 1024 * 1024, 'fr'), '5.00 Mo');

  const now = 1733900000000;
  assert.equal(formatSyncTimestamp(null, 'en', now), 'Bundled local archive');
  assert.equal(formatSyncTimestamp(null, 'fr', now), 'Cache statique local');
  assert.equal(formatSyncTimestamp(now - 10_000, 'en', now), 'Just now');
  assert.equal(formatSyncTimestamp(now - 10_000, 'fr', now), 'À l’instant');
  assert.equal(formatSyncTimestamp(now - 5 * 60_000, 'en', now), '5m ago');
  assert.equal(formatSyncTimestamp(now - 5 * 60_000, 'fr', now), 'Il y a 5 min');
});

test('isFirestoreNetworkUnavailableError detects Firestore timeout/offline errors but not permission errors', () => {
  assert.equal(FIRESTORE_NETWORK_TIMEOUT_MS < 10_000, true);
  assert.equal(
    isFirestoreNetworkUnavailableError({ code: 'unavailable', message: 'The client is offline.' }),
    true
  );
  assert.equal(
    isFirestoreNetworkUnavailableError(
      new Error("Could not reach Cloud Firestore backend. Backend didn't respond within 10 seconds.")
    ),
    true
  );
  assert.equal(isFirestoreNetworkUnavailableError(new Error('Firestore network timeout')), true);
  assert.equal(isFirestoreNetworkUnavailableError(new Error('Failed to fetch')), true);
  assert.equal(
    isFirestoreNetworkUnavailableError({ code: 'permission-denied', message: 'Missing or insufficient permissions.' }),
    false
  );
  assert.equal(isFirestoreNetworkUnavailableError(null), false);
});
