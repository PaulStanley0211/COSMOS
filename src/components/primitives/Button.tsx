import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'glass' | 'solid' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

const variantClasses: Record<Variant, string> = {
  glass:
    'liquid-glass text-primary hover:bg-white/20 transition-colors',
  solid:
    'bg-primary text-on-primary hover:scale-105 active:scale-95 transition-transform shadow-glow',
  ghost:
    'text-primary/60 hover:text-primary border-b border-white/20 hover:border-white transition-colors',
  outline:
    'border border-white/20 text-primary hover:bg-primary hover:text-on-primary transition-colors',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-6 py-2 text-label-sm rounded-full uppercase tracking-[0.2em]',
  md: 'px-8 py-3 text-body-md rounded-full',
  lg: 'px-12 py-5 text-display-md rounded-full',
};

export function Button({
  variant = 'glass',
  size = 'md',
  className = '',
  children,
  type,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type ?? 'button'}
      className={`font-display inline-flex items-center justify-center gap-3 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
