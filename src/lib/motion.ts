import type { Easing, Transition, Variants } from 'framer-motion';

export const EASE_STANDARD: Easing = [0.25, 0.46, 0.45, 0.94];
export const EASE_SHARP: Easing = [0.76, 0, 0.24, 1];
export const EASE_OVERSHOOT: Easing = [0.34, 1.56, 0.64, 1];
export const EASE_OUT: Easing = [0.16, 1, 0.3, 1];

export const DURATION = {
  fast: 0.2,
  base: 0.3,
  image: 0.65,
  fadeUp: 0.7,
  line: 0.9,
  counter: 1.4,
} as const;

export const STAGGER = {
  word: 0.1,
  item: 0.09,
} as const;

export const VIEWPORT_AMOUNT = 0.1;

export const VIEWPORT: { once: true; amount: number } = {
  once: true,
  amount: VIEWPORT_AMOUNT,
};

export const TRANSITION_FADE_UP: Transition = {
  duration: DURATION.fadeUp,
  ease: EASE_STANDARD,
};

export const TRANSITION_IMAGE: Transition = {
  duration: DURATION.image,
  ease: EASE_OVERSHOOT,
};

export const TRANSITION_LINE: Transition = {
  duration: DURATION.line,
  ease: EASE_SHARP,
};

export const SPRING_CARD: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 22,
};

export const SPRING_BUTTON: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 20,
};

export const fadeUpVariants = (reduced: boolean | null): Variants =>
  reduced
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: TRANSITION_FADE_UP },
      }
    : {
        hidden: { opacity: 0, filter: 'blur(12px)', y: 28 },
        show: {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          transition: TRANSITION_FADE_UP,
        },
      };

export const staggerParentVariants = (
  staggerChildren: number = STAGGER.item,
  delayChildren: number = 0,
): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const imageEntranceVariants = (reduced: boolean | null): Variants =>
  reduced
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: DURATION.image } },
      }
    : {
        hidden: { opacity: 0, scale: 0.92, filter: 'blur(10px)' },
        show: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          transition: TRANSITION_IMAGE,
        },
      };

export const lineRevealVariants: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: TRANSITION_LINE },
};

export const cardHoverProps = (reduced: boolean | null) =>
  reduced
    ? {}
    : ({
        whileHover: { y: -7, scale: 1.018 },
        transition: SPRING_CARD,
      } as const);

export const cardInnerHoverVariants: Variants = {
  rest: { y: 0 },
  hover: { y: -3, transition: { delay: 0.15, ...SPRING_CARD } },
};

export const buttonHoverProps = (reduced: boolean | null) =>
  reduced
    ? {}
    : ({
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.97 },
        transition: SPRING_BUTTON,
      } as const);

export const linkHoverProps = (reduced: boolean | null) =>
  reduced
    ? {}
    : ({
        whileHover: { x: 3 },
        transition: SPRING_BUTTON,
      } as const);

export const splitWordVariants = (reduced: boolean | null): Variants =>
  reduced
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: DURATION.fadeUp } },
      }
    : {
        hidden: { filter: 'blur(10px)', opacity: 0, y: 40 },
        show: {
          filter: ['blur(10px)', 'blur(4px)', 'blur(0px)'],
          opacity: [0, 0.5, 1],
          y: [40, -4, 0],
          transition: {
            duration: DURATION.fadeUp,
            times: [0, 0.5, 1],
            ease: EASE_STANDARD,
          },
        },
      };
