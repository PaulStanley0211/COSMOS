import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { fadeUpVariants, VIEWPORT } from '../../lib/motion';

type MotionSectionProps = HTMLMotionProps<'section'> & { delay?: number };

export function MotionSection({ children, delay = 0, transition, ...props }: MotionSectionProps) {
  const reduced = useReducedMotion();
  const variants = fadeUpVariants(reduced);

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={variants}
      transition={{ ...(transition ?? {}), delay }}
      {...props}
    >
      {children}
    </motion.section>
  );
}
