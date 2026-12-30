import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  getCursorVisualStyle,
  LASS_CURSOR_MARK_URL,
  resolveCursorVariantFromTarget,
  type CursorVariant,
} from '../utils/timecode';

const RING_SPRING_CONFIG = { stiffness: 460, damping: 32, mass: 0.45 };

export const CustomCursor: React.FC = () => {
  const prefersReduced = Boolean(useReducedMotion());
  const [isFinePointer, setIsFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(pointer: fine)').matches;
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const springX = useSpring(rawX, RING_SPRING_CONFIG);
  const springY = useSpring(rawY, RING_SPRING_CONFIG);

  const ringX = prefersReduced ? rawX : springX;
  const ringY = prefersReduced ? rawY : springY;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncPointerMode = () => setIsFinePointer(mediaQuery.matches);
    syncPointerMode();
    mediaQuery.addEventListener('change', syncPointerMode);

    return () => {
      mediaQuery.removeEventListener('change', syncPointerMode);
    };
  }, []);

  useEffect(() => {
    if (!isFinePointer || !isVisible) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }
    document.documentElement.classList.add('has-custom-cursor');
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [isFinePointer, isVisible]);

  useEffect(() => {
    if (!isFinePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        setIsVisible(false);
        return;
      }

      rawX.set(event.clientX);
      rawY.set(event.clientY);

      const resolved = resolveCursorVariantFromTarget(event.target);
      setVariant(resolved.variant);
      setIsVisible(!resolved.hiddenOverIframe);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      setIsPressed(true);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
      setIsPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('blur', handlePointerLeave);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [isFinePointer, rawX, rawY]);

  if (!isFinePointer) {
    return null;
  }

  const visual = getCursorVisualStyle(variant, isPressed);
  const shapeTransition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.18, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div
      aria-hidden="true"
      data-testid="custom-cursor"
      data-cursor-variant={variant}
      data-cursor-visible={isVisible ? 'true' : 'false'}
      data-cursor-pressed={isPressed ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Outer studio reticle ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          width: visual.ringWidth,
          height: visual.ringHeight,
          borderRadius: visual.ringRadius,
          rotate: visual.ringRotateDeg,
          scale: visual.pressScale,
          borderColor: visual.borderColor,
          backgroundColor: visual.backgroundColor,
        }}
        transition={shapeTransition}
        className="absolute top-0 left-0 flex items-center justify-center border-[1.5px]"
      >
        {variant === 'media' && (
          <img
            src={LASS_CURSOR_MARK_URL}
            alt=""
            aria-hidden="true"
            className="h-6 w-auto object-contain select-none"
            style={{ opacity: visual.lassMarkOpacity }}
          />
        )}
      </motion.div>

      {/* Precision center dot + trailing Lass crest */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: visual.pressScale,
        }}
        transition={shapeTransition}
        className="absolute top-0 left-0 flex items-center justify-center"
      >
        <motion.span
          animate={{
            width: visual.dotWidth,
            height: visual.dotHeight,
            borderRadius: visual.dotRadius,
            backgroundColor: visual.dotColor,
          }}
          transition={shapeTransition}
          className="block"
        />

        {variant !== 'media' && visual.showLassMark && (
          <motion.img
            src={LASS_CURSOR_MARK_URL}
            alt=""
            animate={{
              opacity: visual.lassMarkOpacity,
              scale: variant === 'interactive' ? 1.08 : 0.85,
              x: variant === 'interactive' ? 22 : 16,
              y: variant === 'interactive' ? 20 : 14,
            }}
            transition={shapeTransition}
            className="pointer-events-none absolute h-[18px] w-auto object-contain select-none"
          />
        )}
      </motion.div>
    </div>
  );
};
