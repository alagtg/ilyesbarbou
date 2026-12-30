import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getDocs,
  getDocsFromCache,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  updateDoc,
  waitForPendingWrites,
  where,
  type DocumentData,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from 'firebase/firestore';
import {
  BIOGRAPHY_DOSSIER,
  CASE_STUDIES,
  CERTIFICATION_LIST,
  CLIENT_GROUPS,
  CLIENT_LOGOS,
  CREATIVE_FEATURES,
  CV_URL,
  DESKTOP_WALLPAPER_URL,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  FILMOGRAPHY_ITEMS,
  FILMS,
  INTERNSHIP_LIST,
  LASS_LOGO_SRC,
  MERCH_ITEMS,
  PHOTO_ALBUMS,
  REELS_VIDEOS,
  SECRET_PRESS_ARCHIVES,
  SOCIAL_LINKS,
  TEACHING_LIST,
  VOLUNTEERING_LIST,
} from '../data/portfolioData';
import {
  OperationType,
  auth,
  db,
  ensureFirestoreNetworkEnabled,
  handleFirestoreError,
  isAuthorizedAdminUser,
  isFirestoreNetworkPaused,
  pauseFirestoreNetwork,
} from '../lib/firebase';
import {
  buildCmsDocId,
  collectPortfolioMediaAssets,
  mergePortfolioContent,
  normalizeCmsTargetKey,
  prepareCmsWriteData,
  type CmsEntry,
  type CmsSection,
  type MergedPortfolioContent,
  type StaticPortfolioSeed,
} from '../utils/cmsContent';
import { UI_COPY } from '../utils/i18n';
import {
  FIRESTORE_NETWORK_TIMEOUT_MS,
  clearOfflineSnapshot,
  clearServiceWorkerAssetCaches,
  deriveSyncStatus,
  getStoredSnapshotByteSize,
  inspectBrowserStorage,
  isFirestoreNetworkUnavailableError,
  loadOfflineSnapshot,
  requestBrowserPersistentStorage,
  saveOfflineSnapshot,
  type StorageBreakdown,
  type SyncStatus,
} from '../utils/offlineStorage';
import { useLanguage } from './LanguageContext';

export const STATIC_PORTFOLIO_SEED: StaticPortfolioSeed = {
  films: FILMS,
  filmography: FILMOGRAPHY_ITEMS,
  caseStudies: CASE_STUDIES,
  resumeByTrack: {
    experience: EXPERIENCE_LIST,
    education: EDUCATION_LIST,
    internship: INTERNSHIP_LIST,
    certification: CERTIFICATION_LIST,
    teaching: TEACHING_LIST,
    volunteering: VOLUNTEERING_LIST,
  },
  features: CREATIVE_FEATURES,
  albums: PHOTO_ALBUMS,
  merch: MERCH_ITEMS,
  clientGroups: CLIENT_GROUPS,
  clientLogos: CLIENT_LOGOS,
  reels: REELS_VIDEOS,
  pressArchives: SECRET_PRESS_ARCHIVES,
  biography: BIOGRAPHY_DOSSIER,
  defaultSiteSettings: {
    en: {
      role: UI_COPY.en.nle.role,
      basedIn: UI_COPY.en.nle.basedIn,
      availableWorldwide: UI_COPY.en.nle.availableWorldwide,
      contactHeading: UI_COPY.en.contact.heading,
      contactPrompt: UI_COPY.en.nle.contactPrompt,
      phone: '+21629799413',
      email: 'ilyesbarbou@gmail.com',
      cvUrl: CV_URL,
      bioButtonLabel: UI_COPY.en.nle.bioButton,
      heroLogoUrl: LASS_LOGO_SRC,
      wallpaperUrl: DESKTOP_WALLPAPER_URL,
      footerCopyright: UI_COPY.en.footer.copyright,
      socialLinks: [...SOCIAL_LINKS],
    },
    fr: {
      role: UI_COPY.fr.nle.role,
      basedIn: UI_COPY.fr.nle.basedIn,
      availableWorldwide: UI_COPY.fr.nle.availableWorldwide,
      contactHeading: UI_COPY.fr.contact.heading,
      contactPrompt: UI_COPY.fr.nle.contactPrompt,
      phone: '+21629799413',
      email: 'ilyesbarbou@gmail.com',
      cvUrl: CV_URL,
      bioButtonLabel: UI_COPY.fr.nle.bioButton,
      heroLogoUrl: LASS_LOGO_SRC,
      wallpaperUrl: DESKTOP_WALLPAPER_URL,
      footerCopyright: UI_COPY.fr.footer.copyright,
      socialLinks: [...SOCIAL_LINKS],
    },
  },
};

export interface SaveCmsItemParams {
  section: CmsSection;
  targetKey: string;
  data: Record<string, unknown>;
  dataFr?: Record<string, unknown>;
  sortOrder?: number;
  isPublished?: boolean;
}

interface PortfolioContentContextValue {
  content: MergedPortfolioContent;
  enContent: MergedPortfolioContent;
  frContent: MergedPortfolioContent;
  rawEntries: CmsEntry[];
  isLoadingCms: boolean;
  isSyncing: boolean;
  isOnline: boolean;
  syncStatus: SyncStatus;
  lastSyncedAt: number | null;
  pendingSyncCount: number;
  syncError: string | null;
  serviceWorkerReady: boolean;
  storageBreakdown: StorageBreakdown;
  authReady: boolean;
  user: User | null;
  isAuthorizedAdmin: boolean;
  availableMediaAssets: string[];
  refreshCmsEntries: () => Promise<void>;
  refreshStorageStats: () => Promise<void>;
  requestPersistentStorage: () => Promise<boolean>;
  clearOfflineCache: () => Promise<void>;
  saveCmsItem: (params: SaveCmsItemParams) => Promise<void>;
  hideOrDeleteItem: (params: {
    section: CmsSection;
    targetKey: string;
    isStaticDefault: boolean;
  }) => Promise<void>;
  restoreDefaultItem: (params: { section: CmsSection; targetKey: string }) => Promise<void>;
}

const DEFAULT_EN_MERGED = mergePortfolioContent({
  entries: [],
  language: 'en',
  seed: STATIC_PORTFOLIO_SEED,
});

const DEFAULT_FR_MERGED = mergePortfolioContent({
  entries: [],
  language: 'fr',
  seed: STATIC_PORTFOLIO_SEED,
});

const AVAILABLE_ASSETS = collectPortfolioMediaAssets(STATIC_PORTFOLIO_SEED);

const DEFAULT_STORAGE_BREAKDOWN: StorageBreakdown = {
  supported: false,
  persisted: null,
  usageBytes: null,
  quotaBytes: null,
  localSnapshotBytes: 0,
  cachedEntriesCount: 0,
};

const PortfolioContentContext = createContext<PortfolioContentContextValue>({
  content: DEFAULT_EN_MERGED,
  enContent: DEFAULT_EN_MERGED,
  frContent: DEFAULT_FR_MERGED,
  rawEntries: [],
  isLoadingCms: false,
  isSyncing: false,
  isOnline: true,
  syncStatus: 'synced',
  lastSyncedAt: null,
  pendingSyncCount: 0,
  syncError: null,
  serviceWorkerReady: false,
  storageBreakdown: DEFAULT_STORAGE_BREAKDOWN,
  authReady: false,
  user: null,
  isAuthorizedAdmin: false,
  availableMediaAssets: AVAILABLE_ASSETS,
  refreshCmsEntries: async () => {},
  refreshStorageStats: async () => {},
  requestPersistentStorage: async () => false,
  clearOfflineCache: async () => {},
  saveCmsItem: async () => {},
  hideOrDeleteItem: async () => {},
  restoreDefaultItem: async () => {},
});

function parseDocToCmsEntry(docId: string, raw: Record<string, unknown>): CmsEntry | null {
  if (typeof raw.section !== 'string' || typeof raw.targetKey !== 'string') return null;
  return {
    id: typeof raw.id === 'string' ? raw.id : docId,
    section: raw.section as CmsSection,
    targetKey: raw.targetKey,
    operation: raw.operation === 'delete' ? 'delete' : 'upsert',
    isPublished: raw.isPublished !== false,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 0,
    data: (raw.data && typeof raw.data === 'object' ? raw.data : {}) as Record<string, unknown>,
    dataFr: (raw.dataFr && typeof raw.dataFr === 'object' ? raw.dataFr : {}) as Record<
      string,
      unknown
    >,
    updatedBy: typeof raw.updatedBy === 'string' ? raw.updatedBy : '',
    updatedAt: raw.updatedAt,
    createdAt: raw.createdAt,
  };
}

export function PortfolioContentProvider({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  const initialSnapshotRef = useRef(
    typeof window !== 'undefined' ? loadOfflineSnapshot(window.localStorage) : null
  );

  const [rawEntries, setRawEntries] = useState<CmsEntry[]>(
    () => initialSnapshotRef.current?.entries ?? []
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(
    () => initialSnapshotRef.current?.syncedAt ?? null
  );
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(
    () => initialSnapshotRef.current?.pendingCount ?? 0
  );
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isLoadingCms, setIsLoadingCms] = useState(
    () => !initialSnapshotRef.current
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [serviceWorkerReady, setServiceWorkerReady] = useState(false);
  const [storageBreakdown, setStorageBreakdown] = useState<StorageBreakdown>(() => ({
    ...DEFAULT_STORAGE_BREAKDOWN,
    localSnapshotBytes:
      typeof window !== 'undefined' ? getStoredSnapshotByteSize(window.localStorage) : 0,
    cachedEntriesCount: initialSnapshotRef.current?.entries.length ?? 0,
  }));

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const isAuthorizedAdmin = useMemo(() => isAuthorizedAdminUser(user), [user]);
  const rawEntriesById = useMemo(() => {
    const map = new Map<string, CmsEntry>();
    for (const entry of rawEntries) {
      map.set(entry.id, entry);
    }
    return map;
  }, [rawEntries]);
  const rawEntriesByIdRef = useRef(rawEntriesById);
  rawEntriesByIdRef.current = rawEntriesById;
  const rawEntriesRef = useRef(rawEntries);
  rawEntriesRef.current = rawEntries;
  const lastSyncedAtRef = useRef(lastSyncedAt);
  lastSyncedAtRef.current = lastSyncedAt;

  const refreshStorageStats = useCallback(async (entriesCountOverride?: number) => {
    const localBytes =
      typeof window !== 'undefined' ? getStoredSnapshotByteSize(window.localStorage) : 0;
    const count =
      typeof entriesCountOverride === 'number'
        ? entriesCountOverride
        : rawEntriesRef.current.length;
    const stats = await inspectBrowserStorage(localBytes, count);
    setStorageBreakdown(stats);
  }, []);

  useEffect(() => {
    void refreshStorageStats();
  }, [refreshStorageStats]);

  // Listen to Service Worker lifecycle readiness
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    let active = true;
    const checkSw = async () => {
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (active && reg && (reg.active || reg.waiting || reg.installing)) {
          setServiceWorkerReady(Boolean(reg.active));
        }
        await navigator.serviceWorker.ready;
        if (active) setServiceWorkerReady(true);
      } catch {
        // Ignore service worker unsupported / restricted environments
      }
    };
    void checkSw();

    const handleControllerChange = () => {
      if (active) setServiceWorkerReady(true);
    };
    navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);
    return () => {
      active = false;
      navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
    };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const persistSnapshotState = useCallback(
    (entries: CmsEntry[], nextSyncedAt: number | null, nextPendingCount: number) => {
      const publicEntries = entries.filter((entry) => entry.isPublished === true);
      if (typeof window !== 'undefined') {
        saveOfflineSnapshot(
          {
            entries: publicEntries,
            syncedAt: nextSyncedAt,
            pendingCount: nextPendingCount,
          },
          window.localStorage
        );
      }
      void refreshStorageStats(publicEntries.length);
    },
    [refreshStorageStats]
  );

  const fetchEntries = useCallback(
    async (adminMode: boolean, options?: { forceNetworkRetry?: boolean }) => {
      const onlineNow = typeof navigator === 'undefined' || navigator.onLine !== false;
      const forceRetry = options?.forceNetworkRetry === true;
      setIsSyncing(true);
      if (rawEntriesRef.current.length === 0) {
        setIsLoadingCms(true);
      }
      const path = 'cms_entries';
      const PAGE_SIZE = 150;
      const MAX_PAGES = 5;
      const buildPageQuery = (cursor: QueryDocumentSnapshot | null) => {
        const baseConstraints = adminMode
          ? [orderBy(documentId()), limit(PAGE_SIZE)]
          : [where('isPublished', '==', true), orderBy(documentId()), limit(PAGE_SIZE)];
        return cursor
          ? query(collection(db, path), ...baseConstraints, startAfter(cursor))
          : query(collection(db, path), ...baseConstraints);
      };

      const loadCachedFallback = async () => {
        try {
          const cachedSnapshot = await getDocsFromCache(buildPageQuery(null));
          if (!cachedSnapshot.empty) {
            const cachedLoaded: CmsEntry[] = [];
            cachedSnapshot.forEach((docSnap) => {
              const parsed = parseDocToCmsEntry(
                docSnap.id,
                docSnap.data() as Record<string, unknown>
              );
              if (parsed) cachedLoaded.push(parsed);
            });
            if (cachedLoaded.length > 0) {
              setRawEntries(cachedLoaded);
            }
          }
        } catch {
          // Retain existing localStorage snapshot cleanly
        }
      };

      if (rawEntriesRef.current.length === 0) {
        await loadCachedFallback();
      }

      let timeoutId: ReturnType<typeof setTimeout> | undefined;

      try {
        if (forceRetry && onlineNow) {
          await ensureFirestoreNetworkEnabled();
        }

        if (!onlineNow || (!forceRetry && isFirestoreNetworkPaused())) {
          if (!onlineNow) {
            setIsOnline(false);
            await pauseFirestoreNetwork();
          } else {
            setIsOnline(false);
          }
          await loadCachedFallback();
          setSyncError(null);
          return;
        }

        const loaded: CmsEntry[] = [];
        let cursor: QueryDocumentSnapshot | null = null;
        let servedFromCacheOnly = false;
        let hasPendingWrites = false;

        for (let page = 0; page < MAX_PAGES; page += 1) {
          const remoteFetch: Promise<QuerySnapshot<DocumentData>> = getDocs(
            buildPageQuery(cursor)
          );
          // Prevent unhandled rejection warning if our timeout guard settles first
          remoteFetch.catch(() => {});

          const timeoutPromise = new Promise<never>((_, reject) => {
            timeoutId = setTimeout(() => {
              reject(new Error('Firestore network timeout'));
            }, FIRESTORE_NETWORK_TIMEOUT_MS);
          });

          const snapshot: QuerySnapshot<DocumentData> = await Promise.race([
            remoteFetch,
            timeoutPromise,
          ]);
          if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
            timeoutId = undefined;
          }

          snapshot.forEach((docSnap: QueryDocumentSnapshot<DocumentData>) => {
            const parsed = parseDocToCmsEntry(
              docSnap.id,
              docSnap.data() as Record<string, unknown>
            );
            if (parsed) loaded.push(parsed);
          });

          if (snapshot.metadata?.hasPendingWrites === true) {
            hasPendingWrites = true;
          }
          if (snapshot.metadata?.fromCache === true && isFirestoreNetworkPaused()) {
            servedFromCacheOnly = true;
            break;
          }
          if (snapshot.docs.length < PAGE_SIZE) {
            break;
          }
          cursor = snapshot.docs[snapshot.docs.length - 1];
        }

        if (servedFromCacheOnly) {
          if (loaded.length > 0) {
            setRawEntries(loaded);
          }
          setIsOnline(false);
          setSyncError(null);
          return;
        }

        const syncedTimestamp = Date.now();
        setIsOnline(true);
        setRawEntries(loaded);
        setLastSyncedAt(syncedTimestamp);
        setPendingSyncCount(hasPendingWrites ? 1 : 0);
        setSyncError(null);
        persistSnapshotState(loaded, syncedTimestamp, hasPendingWrites ? 1 : 0);
      } catch (error) {
        const offlineOrTimedOut =
          (typeof navigator !== 'undefined' && navigator.onLine === false) ||
          isFirestoreNetworkUnavailableError(error);

        if (offlineOrTimedOut) {
          await pauseFirestoreNetwork();
          await loadCachedFallback();
          setIsOnline(false);
          setSyncError(null);
          return;
        }

        setSyncError(error instanceof Error ? error.message : 'Sync failed');
        if (adminMode) {
          handleFirestoreError(error, OperationType.LIST, path);
        } else {
          console.warn('Portfolio CMS offline/local cache fallback active:', error);
        }
      } finally {
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
        }
        setIsLoadingCms(false);
        setIsSyncing(false);
      }
    },
    [persistSnapshotState]
  );

  // Listen to browser online / offline status and auto-resync when reconnected
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOnline = () => {
      setIsOnline(true);
      setSyncError(null);
      if (authReady) {
        void (async () => {
          await ensureFirestoreNetworkEnabled();
          let pendingTimeoutId: ReturnType<typeof setTimeout> | undefined;
          try {
            const pendingFlush = waitForPendingWrites(db);
            pendingFlush.catch(() => {});
            await Promise.race([
              pendingFlush,
              new Promise<void>((resolve) => {
                pendingTimeoutId = setTimeout(resolve, 4000);
              }),
            ]);
          } catch {
            // Continue refreshing even if pending flush rejects
          } finally {
            if (pendingTimeoutId !== undefined) {
              clearTimeout(pendingTimeoutId);
            }
          }
          await fetchEntries(isAuthorizedAdmin, { forceNetworkRetry: true });
        })();
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      setIsSyncing(false);
      void pauseFirestoreNetwork();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [authReady, isAuthorizedAdmin, fetchEntries]);

  useEffect(() => {
    if (!authReady) return;
    void fetchEntries(isAuthorizedAdmin);
  }, [authReady, isAuthorizedAdmin, fetchEntries]);

  const refreshCmsEntries = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setIsOnline(false);
      await refreshStorageStats();
      return;
    }
    setIsOnline(true);
    await fetchEntries(isAuthorizedAdmin, { forceNetworkRetry: true });
  }, [fetchEntries, isAuthorizedAdmin, refreshStorageStats]);

  const requestPersistentStorage = useCallback(async () => {
    const granted = await requestBrowserPersistentStorage();
    await refreshStorageStats();
    return granted;
  }, [refreshStorageStats]);

  const clearOfflineCache = useCallback(async () => {
    if (typeof window !== 'undefined') {
      clearOfflineSnapshot(window.localStorage);
    }
    await clearServiceWorkerAssetCaches();
    setPendingSyncCount(0);
    setLastSyncedAt(null);
    if (typeof navigator !== 'undefined' && navigator.onLine !== false && authReady) {
      await fetchEntries(isAuthorizedAdmin);
    } else {
      setRawEntries([]);
      await refreshStorageStats(0);
    }
  }, [authReady, fetchEntries, isAuthorizedAdmin, refreshStorageStats]);

  const saveCmsItem = useCallback(
    async ({
      section,
      targetKey,
      data,
      dataFr = {},
      sortOrder = 0,
      isPublished = true,
    }: SaveCmsItemParams) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !isAuthorizedAdminUser(currentUser)) {
        throw new Error('Administrator verification required before saving changes.');
      }

      const safeKey = normalizeCmsTargetKey(targetKey);
      const entryId = buildCmsDocId(section, safeKey);
      const path = `cms_entries/${entryId}`;
      const previousEntries = rawEntriesRef.current;
      const previousSyncedAt = lastSyncedAtRef.current;
      const existing = rawEntriesByIdRef.current.get(entryId);

      const preparedData = prepareCmsWriteData(section, data);
      const preparedDataFr = prepareCmsWriteData(section, dataFr);

      const writePromise = existing
        ? updateDoc(doc(db, 'cms_entries', entryId), {
            operation: 'upsert',
            isPublished,
            sortOrder,
            data: preparedData,
            dataFr: preparedDataFr,
            updatedBy: currentUser.uid,
            updatedAt: serverTimestamp(),
          })
        : setDoc(doc(db, 'cms_entries', entryId), {
            id: entryId,
            section,
            targetKey: safeKey,
            operation: 'upsert',
            isPublished,
            sortOrder,
            data: preparedData,
            dataFr: preparedDataFr,
            updatedBy: currentUser.uid,
            updatedAt: serverTimestamp(),
            createdAt: serverTimestamp(),
          });

      const localEntry: CmsEntry = {
        id: entryId,
        section,
        targetKey: safeKey,
        operation: 'upsert',
        isPublished,
        sortOrder,
        data: preparedData,
        dataFr: preparedDataFr,
        updatedBy: currentUser.uid,
      };

      const optimisticEntries = [...previousEntries.filter((e) => e.id !== entryId), localEntry];
      const onlineNow =
        (typeof navigator === 'undefined' || navigator.onLine !== false) &&
        !isFirestoreNetworkPaused();

      // Optimistic UI: reflect the mutation immediately before network round-trip completes
      setRawEntries(optimisticEntries);
      setPendingSyncCount((prev) => prev + 1);
      setSyncError(null);
      persistSnapshotState(optimisticEntries, previousSyncedAt, pendingSyncCount + 1);

      if (!onlineNow) {
        void writePromise.catch((error) => {
          setSyncError(error instanceof Error ? error.message : 'Deferred sync error');
        });
        return;
      }

      try {
        await writePromise;
        const syncedTimestamp = Date.now();
        setLastSyncedAt(syncedTimestamp);
        setPendingSyncCount(0);
        setSyncError(null);
        persistSnapshotState(optimisticEntries, syncedTimestamp, 0);
      } catch (error) {
        // Automatic rollback if Firestore rejects the write
        setRawEntries(previousEntries);
        setPendingSyncCount(0);
        persistSnapshotState(previousEntries, previousSyncedAt, 0);
        handleFirestoreError(error, existing ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [pendingSyncCount, persistSnapshotState]
  );

  const hideOrDeleteItem = useCallback(
    async ({
      section,
      targetKey,
      isStaticDefault,
    }: {
      section: CmsSection;
      targetKey: string;
      isStaticDefault: boolean;
    }) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !isAuthorizedAdminUser(currentUser)) {
        throw new Error('Administrator verification required.');
      }

      const safeKey = normalizeCmsTargetKey(targetKey);
      const entryId = buildCmsDocId(section, safeKey);
      const path = `cms_entries/${entryId}`;
      const previousEntries = rawEntriesRef.current;
      const previousSyncedAt = lastSyncedAtRef.current;
      const existing = rawEntriesByIdRef.current.get(entryId);
      const onlineNow =
        (typeof navigator === 'undefined' || navigator.onLine !== false) &&
        !isFirestoreNetworkPaused();

      if (!isStaticDefault) {
        const optimisticEntries = previousEntries.filter((e) => e.id !== entryId);
        setRawEntries(optimisticEntries);
        setPendingSyncCount((prev) => prev + 1);
        persistSnapshotState(optimisticEntries, previousSyncedAt, pendingSyncCount + 1);

        const deletePromise = existing ? deleteDoc(doc(db, 'cms_entries', entryId)) : Promise.resolve();
        if (!onlineNow) {
          void deletePromise.catch(() => {});
          return;
        }
        try {
          await deletePromise;
          const syncedTimestamp = Date.now();
          setLastSyncedAt(syncedTimestamp);
          setPendingSyncCount(0);
          persistSnapshotState(optimisticEntries, syncedTimestamp, 0);
        } catch (error) {
          setRawEntries(previousEntries);
          setPendingSyncCount(0);
          persistSnapshotState(previousEntries, previousSyncedAt, 0);
          handleFirestoreError(error, OperationType.DELETE, path);
        }
        return;
      }

      const writePromise = existing
        ? updateDoc(doc(db, 'cms_entries', entryId), {
            operation: 'delete',
            isPublished: true,
            sortOrder: existing.sortOrder ?? 0,
            data: {},
            dataFr: {},
            updatedBy: currentUser.uid,
            updatedAt: serverTimestamp(),
          })
        : setDoc(doc(db, 'cms_entries', entryId), {
            id: entryId,
            section,
            targetKey: safeKey,
            operation: 'delete',
            isPublished: true,
            sortOrder: 0,
            data: {},
            dataFr: {},
            updatedBy: currentUser.uid,
            updatedAt: serverTimestamp(),
            createdAt: serverTimestamp(),
          });

      const hiddenEntry: CmsEntry = {
        id: entryId,
        section,
        targetKey: safeKey,
        operation: 'delete',
        isPublished: true,
        sortOrder: existing?.sortOrder ?? 0,
        data: {},
        dataFr: {},
        updatedBy: currentUser.uid,
      };

      const optimisticEntries = [...previousEntries.filter((e) => e.id !== entryId), hiddenEntry];
      setRawEntries(optimisticEntries);
      setPendingSyncCount((prev) => prev + 1);
      persistSnapshotState(optimisticEntries, previousSyncedAt, pendingSyncCount + 1);

      if (!onlineNow) {
        void writePromise.catch(() => {});
        return;
      }

      try {
        await writePromise;
        const syncedTimestamp = Date.now();
        setLastSyncedAt(syncedTimestamp);
        setPendingSyncCount(0);
        persistSnapshotState(optimisticEntries, syncedTimestamp, 0);
      } catch (error) {
        setRawEntries(previousEntries);
        setPendingSyncCount(0);
        persistSnapshotState(previousEntries, previousSyncedAt, 0);
        handleFirestoreError(error, existing ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [pendingSyncCount, persistSnapshotState]
  );

  const restoreDefaultItem = useCallback(
    async ({ section, targetKey }: { section: CmsSection; targetKey: string }) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !isAuthorizedAdminUser(currentUser)) {
        throw new Error('Administrator verification required.');
      }

      const safeKey = normalizeCmsTargetKey(targetKey);
      const entryId = buildCmsDocId(section, safeKey);
      const path = `cms_entries/${entryId}`;
      const previousEntries = rawEntriesRef.current;
      const previousSyncedAt = lastSyncedAtRef.current;
      const onlineNow =
        (typeof navigator === 'undefined' || navigator.onLine !== false) &&
        !isFirestoreNetworkPaused();

      const optimisticEntries = previousEntries.filter((e) => e.id !== entryId);
      setRawEntries(optimisticEntries);
      setPendingSyncCount((prev) => prev + 1);
      persistSnapshotState(optimisticEntries, previousSyncedAt, pendingSyncCount + 1);

      const deletePromise = deleteDoc(doc(db, 'cms_entries', entryId));
      if (!onlineNow) {
        void deletePromise.catch(() => {});
        return;
      }

      try {
        await deletePromise;
        const syncedTimestamp = Date.now();
        setLastSyncedAt(syncedTimestamp);
        setPendingSyncCount(0);
        persistSnapshotState(optimisticEntries, syncedTimestamp, 0);
      } catch (error) {
        setRawEntries(previousEntries);
        setPendingSyncCount(0);
        persistSnapshotState(previousEntries, previousSyncedAt, 0);
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [pendingSyncCount, persistSnapshotState]
  );

  const enContent = useMemo(
    () =>
      mergePortfolioContent({
        entries: rawEntries,
        language: 'en',
        seed: STATIC_PORTFOLIO_SEED,
        includeUnpublished: false,
      }),
    [rawEntries]
  );

  const frContent = useMemo(
    () =>
      mergePortfolioContent({
        entries: rawEntries,
        language: 'fr',
        seed: STATIC_PORTFOLIO_SEED,
        includeUnpublished: false,
      }),
    [rawEntries]
  );

  const content = language === 'fr' ? frContent : enContent;

  const syncStatus = useMemo(
    () =>
      deriveSyncStatus({
        isOnline,
        isSyncing,
        pendingSyncCount,
        syncError,
      }),
    [isOnline, isSyncing, pendingSyncCount, syncError]
  );

  const value = useMemo<PortfolioContentContextValue>(
    () => ({
      content,
      enContent,
      frContent,
      rawEntries,
      isLoadingCms,
      isSyncing,
      isOnline,
      syncStatus,
      lastSyncedAt,
      pendingSyncCount,
      syncError,
      serviceWorkerReady,
      storageBreakdown,
      authReady,
      user,
      isAuthorizedAdmin,
      availableMediaAssets: AVAILABLE_ASSETS,
      refreshCmsEntries,
      refreshStorageStats,
      requestPersistentStorage,
      clearOfflineCache,
      saveCmsItem,
      hideOrDeleteItem,
      restoreDefaultItem,
    }),
    [
      content,
      enContent,
      frContent,
      rawEntries,
      isLoadingCms,
      isSyncing,
      isOnline,
      syncStatus,
      lastSyncedAt,
      pendingSyncCount,
      syncError,
      serviceWorkerReady,
      storageBreakdown,
      authReady,
      user,
      isAuthorizedAdmin,
      refreshCmsEntries,
      refreshStorageStats,
      requestPersistentStorage,
      clearOfflineCache,
      saveCmsItem,
      hideOrDeleteItem,
      restoreDefaultItem,
    ]
  );

  return (
    <PortfolioContentContext.Provider value={value}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent() {
  return useContext(PortfolioContentContext);
}
