import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const LASS_PRELOADER_SRC = '/assets/aistudio/lass_79dc3b8c.png';

export type LassPreloaderVariant = 'overlay' | 'inline' | 'compact';

interface LassPreloaderProps {
  variant?: LassPreloaderVariant;
  label?: string;
  className?: string;
  testId?: string;
}

export function LassPreloader({
  variant = 'overlay',
  label = 'Loading…',
  className = '',
  testId,
}: LassPreloaderProps) {
  const prefersReduced = Boolean(useReducedMotion());

  if (variant === 'compact') {
    return (
      <span
        data-testid={testId}
        className={`relative inline-flex items-center justify-center ${className}`}
        aria-hidden="true"
      >
        <motion.img
          src={LASS_PRELOADER_SRC}
          alt=""
          width={32}
          height={20}
          decoding="async"
          loading="eager"
          initial={false}
          animate={
            prefersReduced
              ? { opacity: 0.9 }
              : { opacity: [0.5, 1, 0.5], scale: [0.96, 1.03, 0.96] }
          }
          transition={
            prefersReduced
              ? undefined
              : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
          }
          className="h-4 w-auto select-none object-contain drop-shadow-[0_0_6px_rgba(186,149,110,0.45)]"
        />
      </span>
    );
  }

  if (variant === 'inline') {
    return (
      <div
        data-testid={testId}
        className={`flex flex-col items-center justify-center gap-2.5 ${className}`}
        aria-live="polite"
      >
        <motion.img
          src={LASS_PRELOADER_SRC}
          alt=""
          width={96}
          height={60}
          decoding="async"
          loading="eager"
          initial={false}
          animate={
            prefersReduced
              ? { opacity: 0.95 }
              : { opacity: [0.55, 1, 0.55], scale: [0.97, 1.02, 0.97] }
          }
          transition={
            prefersReduced
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="h-11 w-auto select-none object-contain drop-shadow-[0_0_14px_rgba(186,149,110,0.4)]"
        />
        <div
          aria-hidden="true"
          className="relative h-[2px] w-20 overflow-hidden rounded-full bg-[#2f343b]"
        >
          <motion.span
            initial={prefersReduced ? { x: '0%' } : { x: '-100%' }}
            animate={prefersReduced ? { opacity: [0.5, 1, 0.5] } : { x: '220%' }}
            transition={
              prefersReduced
                ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 1.35, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
            }
            className="block h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#ba956e] to-transparent"
          />
        </div>
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  return (
    <div
      data-testid={testId}
      className={`flex flex-col items-center justify-center gap-4 ${className}`}
    >
      <div className="relative flex items-center justify-center px-6 py-4">
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.12, scale: 0.92 }}
            animate={{ opacity: [0.12, 0.28, 0.12], scale: [0.92, 1.08, 0.92] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 rounded-full bg-[#ba956e]/20 blur-2xl"
          />
        )}
        <motion.img
          src={LASS_PRELOADER_SRC}
          alt=""
          width={140}
          height={88}
          decoding="async"
          loading="eager"
          initial={false}
          animate={
            prefersReduced
              ? { opacity: 0.95 }
              : { opacity: [0.6, 1, 0.6], scale: [0.97, 1.02, 0.97] }
          }
          transition={
            prefersReduced
              ? undefined
              : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-10 h-16 w-auto select-none object-contain drop-shadow-[0_0_20px_rgba(186,149,110,0.45)] sm:h-20"
        />
      </div>
      <div
        aria-hidden="true"
        className="relative h-[2px] w-28 overflow-hidden rounded-full bg-[#2f343b]"
      >
        <motion.span
          initial={prefersReduced ? { x: '0%' } : { x: '-100%' }}
          animate={prefersReduced ? { opacity: [0.5, 1, 0.5] } : { x: '220%' }}
          transition={
            prefersReduced
              ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 1.4, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
          }
          className="block h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#ba956e] to-transparent"
        />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
