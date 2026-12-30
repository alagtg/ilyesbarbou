import React, { useCallback, useEffect, useState } from 'react';
import { calculateScrollProgress, type ScrollProgressState } from '../utils/timecode';

const INITIAL_SCROLL_STATE: ScrollProgressState = {
  ratio: 0,
  percentage: 0,
  isScrollable: false,
};

export function useContainerScrollProgress(
  containerRef: React.RefObject<HTMLElement | null>,
  contentRef: React.RefObject<HTMLElement | null>,
  isActive: boolean,
  resetKey?: string | number | null
): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>(INITIAL_SCROLL_STATE);

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el || !isActive) {
      setState(INITIAL_SCROLL_STATE);
      return;
    }
    const next = calculateScrollProgress(el.scrollTop, el.scrollHeight, el.clientHeight);
    setState((prev) =>
      prev.ratio === next.ratio &&
      prev.percentage === next.percentage &&
      prev.isScrollable === next.isScrollable
        ? prev
        : next
    );
  }, [containerRef, isActive]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !isActive) {
      setState(INITIAL_SCROLL_STATE);
      return;
    }

    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    // Measure immediately and on next frame for post-transition layout dimensions
    measure();
    const initTimer = window.setTimeout(measure, 80);

    el.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(el);
      if (contentRef.current) {
        resizeObserver.observe(contentRef.current);
      }
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(initTimer);
      el.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver?.disconnect();
    };
  }, [containerRef, contentRef, isActive, resetKey, measure]);

  return state;
}

export function useWindowScrollProgress(
  enabled: boolean,
  resetKey?: string | number | null
): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>(INITIAL_SCROLL_STATE);

  const measure = useCallback(() => {
    if (!enabled || typeof window === 'undefined' || typeof document === 'undefined') {
      setState(INITIAL_SCROLL_STATE);
      return;
    }
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const scrollHeight = doc.scrollHeight;
    const clientHeight = window.innerHeight || doc.clientHeight;
    const next = calculateScrollProgress(scrollTop, scrollHeight, clientHeight, 16);
    setState((prev) =>
      prev.ratio === next.ratio &&
      prev.percentage === next.percentage &&
      prev.isScrollable === next.isScrollable
        ? prev
        : next
    );
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      setState(INITIAL_SCROLL_STATE);
      return;
    }

    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    measure();
    // Re-measure after section entry animation & async image layout settle
    const settleTimer = window.setTimeout(measure, 320);

    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver?.disconnect();
    };
  }, [enabled, resetKey, measure]);

  return state;
}

interface ScrollProgressBarProps {
  ratio: number;
  percentage: number;
  visible?: boolean;
  accentColor?: string;
  placement?: 'fixed-top' | 'absolute-top';
  ariaLabel?: string;
  testId?: string;
}

export function ScrollProgressBar({
  ratio,
  percentage,
  visible = true,
  accentColor = '#ba956e',
  placement = 'fixed-top',
  ariaLabel = 'Reading progress',
  testId = 'scroll-progress-bar',
}: ScrollProgressBarProps) {
  if (!visible) return null;

  const clampedRatio = Math.min(1, Math.max(0, Number.isFinite(ratio) ? ratio : 0));
  const clampedPct = Math.min(100, Math.max(0, Number.isFinite(percentage) ? percentage : 0));

  const positionClass =
    placement === 'absolute-top'
      ? 'pointer-events-none absolute top-0 right-0 left-0 z-30 h-[3px] overflow-hidden bg-[#2b3038]/80'
      : 'pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] overflow-hidden bg-[#2b3038]/80';

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clampedPct}
      data-testid={testId}
      data-progress={clampedPct}
      className={positionClass}
    >
      <div
        className="h-full w-full will-change-transform"
        style={{
          backgroundColor: accentColor,
          transform: `scaleX(${clampedRatio})`,
          transformOrigin: 'left center',
        }}
      />
    </div>
  );
}
