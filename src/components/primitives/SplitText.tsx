import { motion, useReducedMotion } from 'framer-motion';
import { splitWordVariants, STAGGER } from '../../lib/motion';

type SplitTextProps = {
  text: string;
  className?: string;
  wordClassName?: string;
  mode?: 'mount' | 'viewport';
  baseDelay?: number;
  staggerStart?: number;
};

export function SplitText({
  text,
  className = '',
  wordClassName = '',
  mode = 'viewport',
  baseDelay = 0,
  staggerStart = 0,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  const words = text.split(' ');
  const baseVariants = splitWordVariants(reduced);

  return (
    <span className={`flex flex-wrap ${className}`} style={{ rowGap: '0.1em' }}>
      {words.map((word, i) => {
        const delay = baseDelay + (staggerStart + i) * STAGGER.word;
        return (
          <motion.span
            key={`${word}-${i}`}
            className={wordClassName}
            style={{ display: 'inline-block', marginRight: '0.28em' }}
            variants={baseVariants}
            initial={mode === 'mount' ? 'hidden' : undefined}
            animate={mode === 'mount' ? 'show' : undefined}
            whileInView={mode === 'viewport' ? 'show' : undefined}
            viewport={mode === 'viewport' ? { once: true, amount: 0.5 } : undefined}
            transition={{ delay }}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}
