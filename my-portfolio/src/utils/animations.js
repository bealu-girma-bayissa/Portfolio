/**
 * Reusable animation variants for Framer Motion
 * Respects prefers-reduced-motion for accessibility
 */

const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const getTransition = (duration = 0.5) => {
  return prefersReducedMotion() ? { duration: 0 } : { duration };
};

/**
 * Fade in animation
 */
export const fadeInVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: getTransition(0.6),
  },
  exit: { opacity: 0, transition: getTransition(0.3) },
};

/**
 * Slide up animation
 */
export const slideUpVariants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: getTransition(0.6),
  },
  exit: { opacity: 0, y: 30, transition: getTransition(0.3) },
};

/**
 * Slide in from left
 */
export const slideInLeftVariants = {
  initial: { opacity: 0, x: -30 },
  animate: {
    opacity: 1,
    x: 0,
    transition: getTransition(0.6),
  },
  exit: { opacity: 0, x: -30, transition: getTransition(0.3) },
};

/**
 * Slide in from right
 */
export const slideInRightVariants = {
  initial: { opacity: 0, x: 30 },
  animate: {
    opacity: 1,
    x: 0,
    transition: getTransition(0.6),
  },
  exit: { opacity: 0, x: 30, transition: getTransition(0.3) },
};

/**
 * Scale in animation
 */
export const scaleInVariants = {
  initial: { opacity: 0, scale: 0.9 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: getTransition(0.5),
  },
  exit: { opacity: 0, scale: 0.9, transition: getTransition(0.3) },
};

/**
 * Stagger container - use with children variants
 */
export const staggerContainerVariants = {
  initial: 'initial',
  animate: 'animate',
  exit: 'exit',
  variants: {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  },
};

/**
 * Hover scale effect
 */
export const hoverScaleVariants = {
  hover: { scale: 1.05, transition: getTransition(0.2) },
  tap: { scale: 0.95 },
};

/**
 * Pulse animation
 */
export const pulseVariants = {
  initial: { opacity: 1 },
  animate: {
    opacity: [1, 0.7, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
