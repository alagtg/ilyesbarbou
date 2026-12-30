import type { Transition, Variants } from 'motion/react';

export const SHARED_PILL_SPRING: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.7,
};

export const MOBILE_NAV_SPRING: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 32,
  mass: 0.65,
};

export const SHAKE_KEYFRAMES = [0, -8, 8, -6, 6, -3, 3, 0];

export function getShakeAnimation(shakeTrigger: number, prefersReduced: boolean) {
  if (prefersReduced || shakeTrigger === 0) {
    return { x: 0 };
  }
  return { x: SHAKE_KEYFRAMES };
}

export function getShakeTransition(prefersReduced: boolean): Transition {
  return prefersReduced
    ? { duration: 0 }
    : { duration: 0.38, ease: 'easeInOut' };
}

export function getStaggerContainerVariants(
  prefersReduced: boolean,
  staggerSec = 0.055
): Variants {
  if (prefersReduced) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerSec,
        delayChildren: 0.03,
      },
    },
  };
}

export function getStaggerItemVariants(prefersReduced: boolean): Variants {
  if (prefersReduced) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0 },
    };
  }
  return {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
    },
  };
}
