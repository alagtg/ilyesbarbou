import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { getButtonRingGeometry } from '../utils/timecode';

interface BackButtonWithProgressRingProps {
  loadKey: string;
  onClick: () => void;
}

export function BackButtonWithProgressRing({
  loadKey,
  onClick,
}: BackButtonWithProgressRingProps) {
  const prefersReduced = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 196,
    height: 36,
  });
  const [done, setDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    setDone(Boolean(prefersReduced));
  }, [loadKey, prefersReduced]);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: rect.width, height: rect.height });
      }
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const ring = getButtonRingGeometry(size.width, size.height, 2);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      className="group relative inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#212428] px-3 py-1.5 text-[11px] font-semibold text-[#f4f5f6] whitespace-nowrap shrink-0 transition-colors hover:text-[#ba956e] xl:gap-2 xl:px-3.5 xl:text-xs"
    >
      {/* Subtle perimeter progress ring that fills around the button as page content loads */}
      <svg
        key={loadKey}
        aria-hidden="true"
        data-testid="back-button-progress-ring"
        data-progress-state={done ? 'complete' : 'loading'}
        viewBox={`0 0 ${ring.viewBoxWidth} ${ring.viewBoxHeight}`}
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <rect
          x={ring.x}
          y={ring.y}
          width={ring.rectWidth}
          height={ring.rectHeight}
          rx={ring.rx}
          stroke="#323741"
          strokeWidth="1.25"
          className="transition-colors duration-200 group-hover:stroke-[#ba956e]/50"
        />
        <motion.rect
          x={ring.x}
          y={ring.y}
          width={ring.rectWidth}
          height={ring.rectHeight}
          rx={ring.rx}
          pathLength={100}
          stroke="#ba956e"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray="100"
          initial={{ strokeDashoffset: prefersReduced ? 0 : 100, opacity: 1 }}
          animate={{
            strokeDashoffset: 0,
            opacity: done ? 0.45 : 0.95,
          }}
          transition={{
            strokeDashoffset: { duration: prefersReduced ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.4 },
          }}
          onAnimationComplete={() => setDone(true)}
        />
      </svg>

      <ArrowLeft className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
      <span className="relative z-10">Ilyes_Barbou_Portfolio</span>
    </button>
  );
}
