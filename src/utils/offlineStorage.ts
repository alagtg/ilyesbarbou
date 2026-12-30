import type { CmsEntry } from './cmsContent';
import type { Language } from './i18n';

export const OFFLINE_CMS_STORAGE_KEY = 'ib_portfolio_cms_snapshot_v1';
export const OFFLINE_CMS_SNAPSHOT_VERSION = 1;
export const SW_CACHE_PREFIX = 'ib-portfolio-';

export type SyncStatus = 'synced' | 'syncing' | 'offline' | 'pending' | 'error';

export interface OfflineCmsSnapshot {
  version: number;
  entries: CmsEntry[];
  syncedAt: number | null;
  pendingCount: number;
}

export interface StorageBreakdown {
  supported: boolean;
  persisted: boolean | null;
  usageBytes: number | null;
  quotaBytes: number | null;
  localSnapshotBytes: number;
  cachedEntriesCount: number;
}

export interface SaveSnapshotResult {
  ok: boolean;
  bytes: number;
  error?: string;
}

const VALID_CMS_SECTIONS = new Set([
  'siteSettings',
  'biography',
  'films',
  'filmography',
  'caseStudies',
  'resume',
  'features',
  'albums',
  'merch',
  'clientGroups',
  'clientLogos',
  'reels',
  'pressArchives',
]);

function getDefaultStorage(): Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function isValidCmsEntry(raw: unknown): raw is CmsEntry {
  if (!raw || typeof raw !== 'object') return false;
  const candidate = raw as Partial<CmsEntry>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    typeof candidate.section === 'string' &&
    VALID_CMS_SECTIONS.has(candidate.section) &&
    typeof candidate.targetKey === 'string' &&
    (candidate.operation === 'upsert' || candidate.operation === 'delete') &&
    typeof candidate.isPublished === 'boolean' &&
    typeof candidate.sortOrder === 'number' &&
    typeof candidate.data === 'object' &&
    candidate.data !== null
  );
}

/**
 * Strips non-JSON-safe Firestore Timestamp instances and excludes unpublished
 * admin drafts before serializing public portfolio snapshot to localStorage.
 */
export function sanitizeCmsEntriesForStorage(entries: readonly CmsEntry[]): CmsEntry[] {
  return entries
    .filter((entry) => entry.isPublished === true)
    .map((entry) => ({
      id: entry.id,
      section: entry.section,
      targetKey: entry.targetKey,
      operation: entry.operation,
      isPublished: true,
      sortOrder: typeof entry.sortOrder === 'number' ? entry.sortOrder : 0,
      data: entry.data && typeof entry.data === 'object' ? entry.data : {},
      dataFr: entry.dataFr && typeof entry.dataFr === 'object' ? entry.dataFr : {},
      updatedBy: typeof entry.updatedBy === 'string' ? entry.updatedBy : '',
    }));
}

export function estimateUtf8Bytes(value: string): number {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(value).length;
  }
  return value.length * 2;
}

export function loadOfflineSnapshot(
  storage: Pick<Storage, 'getItem'> | null | undefined = getDefaultStorage()
): OfflineCmsSnapshot | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(OFFLINE_CMS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OfflineCmsSnapshot>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.version !== OFFLINE_CMS_SNAPSHOT_VERSION) return null;
    if (!Array.isArray(parsed.entries)) return null;

    const entries = parsed.entries.filter(
      (entry): entry is CmsEntry => isValidCmsEntry(entry) && entry.isPublished === true
    );
    const syncedAt =
      typeof parsed.syncedAt === 'number' && Number.isFinite(parsed.syncedAt)
        ? parsed.syncedAt
        : null;
    const pendingCount =
      typeof parsed.pendingCount === 'number' &&
      Number.isFinite(parsed.pendingCount) &&
      parsed.pendingCount >= 0
        ? Math.floor(parsed.pendingCount)
        : 0;

    return {
      version: OFFLINE_CMS_SNAPSHOT_VERSION,
      entries,
      syncedAt,
      pendingCount,
    };
  } catch {
    return null;
  }
}

export function saveOfflineSnapshot(
  input: {
    entries: readonly CmsEntry[];
    syncedAt: number | null;
    pendingCount?: number;
  },
  storage: Pick<Storage, 'setItem'> | null | undefined = getDefaultStorage()
): SaveSnapshotResult {
  const snapshot: OfflineCmsSnapshot = {
    version: OFFLINE_CMS_SNAPSHOT_VERSION,
    entries: sanitizeCmsEntriesForStorage(input.entries),
    syncedAt: input.syncedAt,
    pendingCount: Math.max(0, Math.floor(input.pendingCount ?? 0)),
  };

  let serialized = '';
  try {
    serialized = JSON.stringify(snapshot);
  } catch (error) {
    return {
      ok: false,
      bytes: 0,
      error: error instanceof Error ? error.message : 'Serialization failed',
    };
  }

  const bytes = estimateUtf8Bytes(serialized);
  if (!storage) {
    return { ok: false, bytes, error: 'Storage unavailable' };
  }

  try {
    storage.setItem(OFFLINE_CMS_STORAGE_KEY, serialized);
    return { ok: true, bytes };
  } catch (error) {
    return {
      ok: false,
      bytes,
      error: error instanceof Error ? error.message : 'Unable to write local storage',
    };
  }
}

export function clearOfflineSnapshot(
  storage: Pick<Storage, 'removeItem'> | null | undefined = getDefaultStorage()
): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(OFFLINE_CMS_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function getStoredSnapshotByteSize(
  storage: Pick<Storage, 'getItem'> | null | undefined = getDefaultStorage()
): number {
  if (!storage) return 0;
  try {
    const raw = storage.getItem(OFFLINE_CMS_STORAGE_KEY);
    return raw ? estimateUtf8Bytes(raw) : 0;
  } catch {
    return 0;
  }
}

export const FIRESTORE_NETWORK_TIMEOUT_MS = 7000;

export function isFirestoreNetworkUnavailableError(error: unknown): boolean {
  if (!error) return false;
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '').toLowerCase()
      : '';
  const message = (
    error instanceof Error
      ? error.message
      : typeof error === 'object' && error !== null && 'message' in error
        ? String((error as { message?: unknown }).message ?? '')
        : String(error)
  ).toLowerCase();

  if (
    code === 'unavailable' ||
    code === 'deadline-exceeded' ||
    code === 'aborted' ||
    code === 'cancelled'
  ) {
    return true;
  }

  return (
    message.includes('client is offline') ||
    message.includes('could not reach cloud firestore') ||
    message.includes("backend didn't respond") ||
    message.includes('firestore network timeout') ||
    message.includes('network request failed') ||
    message.includes('failed to fetch') ||
    message.includes('networkerror') ||
    message.includes('timeout') ||
    message.includes('unavailable')
  );
}

export function deriveSyncStatus(input: {
  isOnline: boolean;
  isSyncing: boolean;
  pendingSyncCount: number;
  syncError: string | null;
}): SyncStatus {
  if (input.isSyncing && input.isOnline) {
    return 'syncing';
  }
  if (!input.isOnline) {
    return input.pendingSyncCount > 0 ? 'pending' : 'offline';
  }
  if (input.pendingSyncCount > 0) {
    return 'pending';
  }
  if (input.syncError) {
    return 'error';
  }
  return 'synced';
}

export function formatStorageBytes(bytes: number | null | undefined, lang: Language): string {
  if (bytes === null || bytes === undefined || !Number.isFinite(bytes) || bytes < 0) {
    return '—';
  }
  const units = lang === 'fr' ? ['o', 'Ko', 'Mo', 'Go'] : ['B', 'KB', 'MB', 'GB'];
  if (bytes < 1024) {
    return `${Math.round(bytes)} ${units[0]}`;
  }
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value >= 10 ? value.toFixed(1) : value.toFixed(2)} ${units[idx]}`;
}

export function formatSyncTimestamp(
  timestampMs: number | null | undefined,
  lang: Language,
  nowMs: number = Date.now()
): string {
  if (!timestampMs || !Number.isFinite(timestampMs)) {
    return lang === 'fr' ? 'Cache statique local' : 'Bundled local archive';
  }
  const diffSec = Math.max(0, Math.floor((nowMs - timestampMs) / 1000));
  if (diffSec < 45) {
    return lang === 'fr' ? 'À l’instant' : 'Just now';
  }
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return lang === 'fr' ? `Il y a ${diffMin} min` : `${diffMin}m ago`;
  }
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) {
    return lang === 'fr' ? `Il y a ${diffHours} h` : `${diffHours}h ago`;
  }
  try {
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(timestampMs));
  } catch {
    return new Date(timestampMs).toISOString().slice(0, 16).replace('T', ' ');
  }
}

export async function inspectBrowserStorage(
  localSnapshotBytes: number,
  cachedEntriesCount: number
): Promise<StorageBreakdown> {
  if (typeof navigator === 'undefined' || !navigator.storage) {
    return {
      supported: false,
      persisted: null,
      usageBytes: null,
      quotaBytes: null,
      localSnapshotBytes,
      cachedEntriesCount,
    };
  }

  let persisted: boolean | null = null;
  let usageBytes: number | null = null;
  let quotaBytes: number | null = null;

  try {
    if (typeof navigator.storage.persisted === 'function') {
      persisted = await navigator.storage.persisted();
    }
  } catch {
    persisted = null;
  }

  try {
    if (typeof navigator.storage.estimate === 'function') {
      const estimate = await navigator.storage.estimate();
      usageBytes = typeof estimate.usage === 'number' ? estimate.usage : null;
      quotaBytes = typeof estimate.quota === 'number' ? estimate.quota : null;
    }
  } catch {
    usageBytes = null;
    quotaBytes = null;
  }

  return {
    supported: true,
    persisted,
    usageBytes,
    quotaBytes,
    localSnapshotBytes,
    cachedEntriesCount,
  };
}

export async function requestBrowserPersistentStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage) {
    return false;
  }
  try {
    if (typeof navigator.storage.persisted === 'function') {
      const alreadyPersisted = await navigator.storage.persisted();
      if (alreadyPersisted) return true;
    }
    if (typeof navigator.storage.persist === 'function') {
      return await navigator.storage.persist();
    }
  } catch {
    return false;
  }
  return false;
}

export function countOfflinePortfolioRecords(sections: {
  films: readonly unknown[];
  filmography: readonly unknown[];
  caseStudies: readonly unknown[];
  features: readonly unknown[];
  albums: readonly unknown[];
  merch: readonly unknown[];
  clientGroups: readonly unknown[];
  reels: readonly unknown[];
}): number {
  return (
    sections.films.length +
    sections.filmography.length +
    sections.caseStudies.length +
    sections.features.length +
    sections.albums.length +
    sections.merch.length +
    sections.clientGroups.length +
    sections.reels.length
  );
}

export async function clearServiceWorkerAssetCaches(): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  try {
    const keys = await window.caches.keys();
    const targets = keys.filter(
      (k) => k.startsWith(SW_CACHE_PREFIX) && k.includes('-assets-')
    );
    await Promise.all(targets.map((k) => window.caches.delete(k)));
    return true;
  } catch {
    return false;
  }
}
