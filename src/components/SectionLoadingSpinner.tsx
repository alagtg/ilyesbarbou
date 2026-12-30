import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  SECTION_LOADING_SPINNER_DELAY_MS,
  shouldShowSectionLoadingSpinner,
} from '../utils/timecode';
import { LassPreloader } from './LassPreloader';

export function useDelayedSectionSpinner(
  isPending: boolean,
  transitionKey: string,
  delayMs: number = SECTION_LOADING_SPINNER_DELAY_MS
): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    if (!isPending) {
      return;
    }

    if (shouldShowSectionLoadingSpinner(true, 0, delayMs)) {
      setVisible(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isPending, transitionKey, delayMs]);

  return visible;
}

interface SectionPendingSignalProps {
  onPendingChange: (pending: boolean) => void;
}

export function SectionPendingSignal({ onPendingChange }: SectionPendingSignalProps) {
  useEffect(() => {
    onPendingChange(true);
    return () => {
      onPendingChange(false);
    };
  }, [onPendingChange]);

  return <div aria-hidden="true" className="min-h-[55vh]" />;
}

interface SectionLoadingSpinnerProps {
  visible: boolean;
}

export function SectionLoadingSpinner({ visible }: SectionLoadingSpinnerProps) {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          data-testid="section-loading-spinner"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#212428]/40"
        >
          <div className="sticky top-[64px] flex h-[calc(100dvh-128px)] min-h-[220px] w-full items-center justify-center">
            <motion.div
              initial={prefersReduced ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReduced ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              <LassPreloader variant="overlay" label="Loading section…" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
