import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Lock, LogOut, ShieldAlert } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  AUTHORIZED_ADMIN_EMAIL,
  signInAdminWithGoogle,
  signOutAdmin,
} from '../../lib/firebase';
import {
  getAdminLockoutState,
  resetAdminAttempts,
  verifySecretAdminCodeAsync,
} from '../../utils/adminAuth';
import { getShakeAnimation, getShakeTransition } from '../../utils/motionPresets';
import { AdminLabel } from './AdminFields';

interface AdminAuthGateProps {
  authReady: boolean;
  user: User | null;
  isAuthorizedAdmin: boolean;
  onExitAdmin: () => void;
}

/**
 * Extracted authentication gate for the private admin console.
 * All code verification state, lockout counters, and confirmation flags
 * live strictly in React / module memory (never localStorage or sessionStorage).
 */
export function AdminAuthGate({
  authReady,
  user,
  isAuthorizedAdmin,
  onExitAdmin,
}: AdminAuthGateProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [isCodeConfirmed, setIsCodeConfirmed] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [shakeCount, setShakeCount] = useState(0);
  const [lockoutSeconds, setLockoutSeconds] = useState(() => {
    const initial = getAdminLockoutState();
    return initial.retryAfterMs > 0 ? Math.ceil(initial.retryAfterMs / 1000) : 0;
  });

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = window.setInterval(() => {
      const state = getAdminLockoutState();
      const nextSeconds = state.retryAfterMs > 0 ? Math.ceil(state.retryAfterMs / 1000) : 0;
      setLockoutSeconds(nextSeconds);
      if (nextSeconds === 0) {
        setCodeError(null);
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [lockoutSeconds]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setIsAuthenticating(true);
    try {
      await signInAdminWithGoogle();
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Google Sign-In failed. Please try again.'
      );
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutSeconds > 0 || isVerifyingCode) return;

    setIsVerifyingCode(true);
    try {
      const result = await verifySecretAdminCodeAsync(codeInput);
      if (result.valid) {
        setCodeError(null);
        setCodeInput('');
        setLockoutSeconds(0);
        setIsCodeConfirmed(true);
        return;
      }

      setIsCodeConfirmed(false);
      setShakeCount((prev) => prev + 1);
      if (result.lockedOut) {
        const secs = Math.max(1, Math.ceil(result.retryAfterMs / 1000));
        setLockoutSeconds(secs);
        setCodeError(`Too many failed attempts. Please wait ${secs}s before trying again.`);
      } else {
        setCodeError(
          result.remainingAttempts === 1
            ? 'Invalid confirmation code. 1 attempt remaining before temporary lockout.'
            : `Invalid confirmation code. ${result.remainingAttempts} attempts remaining.`
        );
      }
    } catch {
      setIsCodeConfirmed(false);
      setCodeError('Unable to verify confirmation code securely in this browser.');
    } finally {
      setIsVerifyingCode(false);
    }
  };

  const handleExit = () => {
    setCodeInput('');
    setCodeError(null);
    setIsCodeConfirmed(false);
    setAuthError(null);
    onExitAdmin();
  };

  // Preserve resetAdminAttempts reference only on successful sign-in transition
  useEffect(() => {
    if (isAuthorizedAdmin) {
      resetAdminAttempts();
    }
  }, [isAuthorizedAdmin]);

  return (
    <section
      data-testid="secret-admin-gate"
      className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#121417] px-4 py-10 text-[#f4f5f6]"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#2f343b] bg-[#181b20] p-7 shadow-2xl">
        <div className="mb-5 flex items-center justify-between border-b border-[#2a2f37] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ba956e]/40 bg-[#ba956e]/10 text-[#ba956e]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="font-display text-lg font-bold text-white">
              Studio Content Control
            </h1>
          </div>
        </div>

        {!authReady ? (
          <p className="py-6 text-center font-mono-tc text-xs text-[#9da5b1]">
            Verifying workspace authentication...
          </p>
        ) : user && !isAuthorizedAdmin ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/30 p-3.5 text-xs text-rose-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Unauthorized Account</p>
                <p className="mt-1 leading-relaxed text-rose-200/90">
                  Signed in as <span className="font-mono-tc">{user.email}</span>. Access is
                  restricted to verified portfolio owner{' '}
                  <span className="font-mono-tc">{AUTHORIZED_ADMIN_EMAIL}</span>.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isAuthenticating}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#ba956e] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#121417] transition-colors hover:bg-[#cfa87e] disabled:opacity-60"
              >
                ZOUZ
              </button>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#2f343b] bg-[#141619] px-4 py-2 text-xs font-semibold text-[#c4cfde] hover:border-[#ba956e] hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-[#9da5b1]">
              Private portfolio administration console. Authenticate with the verified owner
              account (Ilyes Barbou) to edit or publish content across all sections.
            </p>

            {!isCodeConfirmed ? (
              <motion.form
                onSubmit={handleVerifyCode}
                animate={getShakeAnimation(shakeCount, prefersReduced)}
                transition={getShakeTransition(prefersReduced)}
                className="space-y-3"
              >
                <div>
                  <AdminLabel htmlFor="admin-confirmation-code">
                    Confirmation Code
                  </AdminLabel>
                  <input
                    id="admin-confirmation-code"
                    type="password"
                    inputMode="numeric"
                    autoComplete="off"
                    disabled={lockoutSeconds > 0 || isVerifyingCode}
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value);
                      if (codeError && lockoutSeconds === 0) setCodeError(null);
                    }}
                    placeholder="Enter confirmation code"
                    className="w-full rounded-lg border border-[#2f343b] bg-[#121417] px-3 py-2.5 text-xs tracking-[0.2em] text-white placeholder:tracking-normal placeholder:text-[#68707c] transition-colors focus:border-[#ba956e] focus:outline-none disabled:opacity-60"
                  />
                </div>

                {codeError && (
                  <div
                    role="alert"
                    data-testid="admin-code-error"
                    className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 text-xs text-rose-200"
                  >
                    {lockoutSeconds > 0
                      ? `Too many failed attempts. Please wait ${lockoutSeconds}s before trying again.`
                      : codeError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={lockoutSeconds > 0 || isVerifyingCode}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#ba956e] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#121417] transition-colors hover:bg-[#cfa87e] disabled:opacity-60"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lockoutSeconds > 0
                      ? `Locked (${lockoutSeconds}s)`
                      : isVerifyingCode
                        ? 'Verifying...'
                        : 'Confirm Code'}
                  </span>
                </button>
              </motion.form>
            ) : (
              <>
                {authError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 text-xs text-rose-200"
                  >
                    {authError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isAuthenticating}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#ba956e] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#121417] transition-colors hover:bg-[#cfa87e] disabled:opacity-60"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAuthenticating ? 'Connecting Google...' : 'ZOUZ'}</span>
                </button>
              </>
            )}
          </div>
        )}

        <div className="mt-6 border-t border-[#2a2f37] pt-4">
          <button
            type="button"
            onClick={handleExit}
            className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg border border-[#2f343b] bg-[#141619] px-3 py-2 text-xs font-semibold text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>
    </section>
  );
}
