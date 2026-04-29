import { motion } from 'framer-motion';
import { lineRevealVariants, VIEWPORT } from '../../lib/motion';

type HudLineProps = {
  className?: string;
};

export function HudLine({ className = '' }: HudLineProps) {
  return (
    <motion.div
      role="presentation"
      aria-hidden
      className={`hud-line origin-left ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={lineRevealVariants}
    />
  );
}
