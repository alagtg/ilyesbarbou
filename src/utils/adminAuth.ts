/**
 * Admin confirmation code verification using salted SHA-256 hashing via Web Crypto
 * and an in-memory brute-force rate limiter.
 *
 * Security invariants:
 * - No plaintext confirmation code is ever stored in source code.
 * - Verification state and attempt counters live strictly in JS memory
 *   (never written to localStorage or sessionStorage).
 * - Digest comparison runs in constant time over equal-length hex strings.
 */

const ADMIN_CODE_SALT = '6db12a1ae9043327c1187da249982c7f';
const ADMIN_CODE_SHA256_DIGEST =
  'a78992f4a4c10453f99a2d2ee98cc8a20deb1a72904d5775dc568f4cfc58bc63';

export const ADMIN_MAX_FAILED_ATTEMPTS = 5;
export const ADMIN_LOCKOUT_DURATION_MS = 60_000;

export interface AdminLockoutState {
  failedAttempts: number;
  lockedUntil: number | null;
}

export interface AdminVerificationResult {
  valid: boolean;
  lockedOut: boolean;
  remainingAttempts: number;
  retryAfterMs: number;
}

function getCryptoSubtle(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error('Secure cryptographic API is unavailable in this environment.');
  }
  return subtle;
}

function bytesToHex(bytes: Uint8Array): string {
  let hex = '';
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

export async function hashAdminSecret(input: string, salt: string): Promise<string> {
  const normalized = (input || '').trim();
  const encoded = new TextEncoder().encode(`${salt}:${normalized}`);
  const buffer = await getCryptoSubtle().digest('SHA-256', encoded);
  return bytesToHex(new Uint8Array(buffer));
}

export function constantTimeHexEqual(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i += 1) {
    const charA = i < a.length ? a.charCodeAt(i) : 0;
    const charB = i < b.length ? b.charCodeAt(i) : 0;
    diff |= charA ^ charB;
  }
  return diff === 0;
}

export async function verifyHashedCode(
  input: string,
  salt: string,
  expectedDigestHex: string
): Promise<boolean> {
  const normalized = (input || '').trim();
  if (!normalized || !salt || !expectedDigestHex) {
    return false;
  }
  const actualDigest = await hashAdminSecret(normalized, salt);
  return constantTimeHexEqual(actualDigest, expectedDigestHex.toLowerCase());
}

/**
 * Pure in-memory rate-limiter state tracker so auth lockout never touches browser storage.
 */
export function createAdminAttemptLimiter(options?: {
  maxAttempts?: number;
  lockoutMs?: number;
}) {
  const maxAttempts = options?.maxAttempts ?? ADMIN_MAX_FAILED_ATTEMPTS;
  const lockoutMs = options?.lockoutMs ?? ADMIN_LOCKOUT_DURATION_MS;
  let state: AdminLockoutState = {
    failedAttempts: 0,
    lockedUntil: null,
  };

  function getLockoutRemainingMs(nowMs: number = Date.now()): number {
    if (state.lockedUntil === null) return 0;
    const remaining = state.lockedUntil - nowMs;
    if (remaining <= 0) {
      state = { failedAttempts: 0, lockedUntil: null };
      return 0;
    }
    return remaining;
  }

  function recordFailure(nowMs: number = Date.now()): AdminVerificationResult {
    const activeLockout = getLockoutRemainingMs(nowMs);
    if (activeLockout > 0) {
      return {
        valid: false,
        lockedOut: true,
        remainingAttempts: 0,
        retryAfterMs: activeLockout,
      };
    }

    const nextFailures = state.failedAttempts + 1;
    if (nextFailures >= maxAttempts) {
      state = {
        failedAttempts: nextFailures,
        lockedUntil: nowMs + lockoutMs,
      };
      return {
        valid: false,
        lockedOut: true,
        remainingAttempts: 0,
        retryAfterMs: lockoutMs,
      };
    }

    state = {
      failedAttempts: nextFailures,
      lockedUntil: null,
    };
    return {
      valid: false,
      lockedOut: false,
      remainingAttempts: Math.max(0, maxAttempts - nextFailures),
      retryAfterMs: 0,
    };
  }

  function reset(): void {
    state = { failedAttempts: 0, lockedUntil: null };
  }

  function getState(nowMs: number = Date.now()): AdminLockoutState & { retryAfterMs: number } {
    const retryAfterMs = getLockoutRemainingMs(nowMs);
    return {
      failedAttempts: state.failedAttempts,
      lockedUntil: state.lockedUntil,
      retryAfterMs,
    };
  }

  return {
    getLockoutRemainingMs,
    recordFailure,
    reset,
    getState,
  };
}

const defaultAdminLimiter = createAdminAttemptLimiter();

export function getAdminLockoutState(nowMs: number = Date.now()) {
  return defaultAdminLimiter.getState(nowMs);
}

export function resetAdminAttempts(): void {
  defaultAdminLimiter.reset();
}

export async function verifySecretAdminCodeAsync(
  input: string,
  nowMs: number = Date.now()
): Promise<AdminVerificationResult> {
  const retryAfterMs = defaultAdminLimiter.getLockoutRemainingMs(nowMs);
  if (retryAfterMs > 0) {
    return {
      valid: false,
      lockedOut: true,
      remainingAttempts: 0,
      retryAfterMs,
    };
  }

  const isMatch = await verifyHashedCode(input, ADMIN_CODE_SALT, ADMIN_CODE_SHA256_DIGEST);
  if (isMatch) {
    defaultAdminLimiter.reset();
    return {
      valid: true,
      lockedOut: false,
      remainingAttempts: ADMIN_MAX_FAILED_ATTEMPTS,
      retryAfterMs: 0,
    };
  }

  return defaultAdminLimiter.recordFailure(nowMs);
}
