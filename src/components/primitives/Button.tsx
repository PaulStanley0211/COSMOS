import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { buttonHoverProps, linkHoverProps } from '../../lib/motion';

type Variant = 'glass' | 'solid' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

const variantClasses: Record<Variant, string> = {
  glass: 'liquid-glass text-primary hover:bg-white/20 transition-colors',
  solid: 'bg-primary text-on-primary shadow-glow',
  ghost: 'text-primary/60 hover:text-primary border-b border-white/20 hover:border-white transition-colors',
  outline: 'border border-white/20 text-primary hover:bg-primary hover:text-on-primary transition-colors',
};

const sizeClasses: Record<Size, string> = {
  sm: 'min-h-[44px] px-6 py-2 text-label-sm rounded-full uppercase tracking-[0.2em]',
  md: 'min-h-[44px] px-8 py-3 text-body-md rounded-full',
  lg: 'min-h-[44px] px-12 py-5 text-display-md rounded-full',
};

export function Button({
  variant = 'glass',
  size = 'md',
  className = '',
  children,
  type,
  ...props
}: ButtonProps) {
  const reduced = useReducedMotion();
  const hover = variant === 'ghost' ? linkHoverProps(reduced) : buttonHoverProps(reduced);

  return (
    <motion.button
      type={type ?? 'button'}
      className={`font-display inline-flex items-center justify-center gap-3 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...hover}
      {...props}
    >
      {children}
    </motion.button>
  );
}
