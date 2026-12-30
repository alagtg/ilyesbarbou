import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  browserPopupRedirectResolver,
  getAuth,
  inMemoryPersistence,
  initializeAuth,
  setPersistence,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  disableNetwork,
  doc,
  enableNetwork,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  FIRESTORE_NETWORK_TIMEOUT_MS,
  isFirestoreNetworkUnavailableError,
} from '../utils/offlineStorage';

export const AUTHORIZED_ADMIN_EMAIL = 'ilyesbarbou@gmail.com';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

function createFirestoreInstance(): Firestore {
  if (typeof window !== 'undefined') {
    const settings = {
      ...(typeof indexedDB !== 'undefined'
        ? {
            localCache: persistentLocalCache({
              tabManager: persistentMultipleTabManager(),
            }),
          }
        : {}),
      experimentalForceLongPolling: true,
    };
    try {
      return initializeFirestore(app, settings, firebaseConfig.firestoreDatabaseId);
    } catch {
      return getFirestore(app, firebaseConfig.firestoreDatabaseId);
    }
  }
  return getFirestore(app, firebaseConfig.firestoreDatabaseId);
}

function createAuthInstance(): Auth {
  if (typeof window !== 'undefined') {
    try {
      return initializeAuth(app, {
        persistence: inMemoryPersistence,
        popupRedirectResolver: browserPopupRedirectResolver,
      });
    } catch {
      const existing = getAuth(app);
      void setPersistence(existing, inMemoryPersistence).catch(() => {});
      return existing;
    }
  }
  return getAuth(app);
}

export const auth = createAuthInstance();
export const db = createFirestoreInstance();

let firestoreNetworkPaused = false;

export function isFirestoreNetworkPaused(): boolean {
  return firestoreNetworkPaused;
}

export async function pauseFirestoreNetwork(): Promise<void> {
  if (firestoreNetworkPaused) return;
  firestoreNetworkPaused = true;
  try {
    await disableNetwork(db);
  } catch {
    // Ignore if Firestore already offline or terminated
  }
}

export async function ensureFirestoreNetworkEnabled(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return false;
  }
  if (!firestoreNetworkPaused) {
    return true;
  }
  try {
    await enableNetwork(db);
    firestoreNetworkPaused = false;
    return true;
  } catch {
    return false;
  }
}

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export function isAuthorizedAdminUser(user: User | null | undefined): boolean {
  if (!user || !user.email) return false;
  return Boolean(user.emailVerified) && user.email.toLowerCase() === AUTHORIZED_ADMIN_EMAIL;
}

export async function signInAdminWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutAdmin() {
  return signOut(auth);
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    await pauseFirestoreNetwork();
    return false;
  }
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const serverProbe = getDocFromServer(doc(db, 'test', 'connection'));
    // Suppress unhandled rejection if timeout settles first
    serverProbe.catch(() => {});

    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(new Error('Firestore network timeout'));
      }, FIRESTORE_NETWORK_TIMEOUT_MS);
    });

    await Promise.race([serverProbe, timeoutPromise]);
    firestoreNetworkPaused = false;
    return true;
  } catch (error) {
    if (isFirestoreNetworkUnavailableError(error)) {
      await pauseFirestoreNetwork();
      return false;
    }
    // Permission-denied on the probe path confirms the Firestore backend responded promptly.
    firestoreNetworkPaused = false;
    return true;
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}
