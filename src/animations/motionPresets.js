export const stageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

export const cardFadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: Math.min(i * 0.06, 0.36),
      duration: 0.38,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const toastSlide = {
  initial: { opacity: 0, y: 24, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 24 } },
  exit: { opacity: 0, y: 16, scale: 0.96, transition: { duration: 0.2 } },
};
