import type { HTMLAttributes, ReactNode } from 'react';

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  variant?: 'base' | 'strong';
  padding?: 'sm' | 'md' | 'lg' | 'none';
  rounded?: 'md' | 'lg' | 'xl' | '2xl' | '3xl';
};

const paddingClasses = {
  none: '',
  sm: 'p-gutter',
  md: 'p-glass',
  lg: 'p-12',
};

const roundedClasses = {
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
  className = '',
  ...props
}: GlassCardProps) {
  const base = variant === 'strong' ? 'liquid-glass-strong' : 'liquid-glass';
  return (
    <div
      className={`${base} ${paddingClasses[padding]} ${roundedClasses[rounded]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
