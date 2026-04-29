import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { cardHoverProps } from '../../lib/motion';

type GlassCardProps = HTMLMotionProps<'div'> & {
  children: ReactNode;
  variant?: 'base' | 'strong';
  padding?: 'sm' | 'md' | 'lg' | 'none';
  rounded?: 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  hover?: boolean;
};

const paddingClasses: Record<NonNullable<GlassCardProps['padding']>, string> = {
  none: '',
  sm: 'p-gutter',
  md: 'p-glass',
  lg: 'p-12',
};

const roundedClasses: Record<NonNullable<GlassCardProps['rounded']>, string> = {
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
};

export function GlassCard({
  children,
  variant = 'base',
  padding = 'md',
  rounded = '2xl',
  hover = false,
  className = '',
  ...props
}: GlassCardProps) {
  const reduced = useReducedMotion();
  const base = variant === 'strong' ? 'liquid-glass-strong' : 'liquid-glass';
  const hoverProps = hover ? cardHoverProps(reduced) : {};

  return (
    <motion.div
      className={`${base} ${paddingClasses[padding]} ${roundedClasses[rounded]} ${className}`}
      {...hoverProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}
