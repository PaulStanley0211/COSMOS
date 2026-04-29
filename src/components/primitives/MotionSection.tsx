import type { HTMLAttributes, ReactNode } from 'react';

type MotionSectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export function MotionSection({ children, className = '', ...props }: MotionSectionProps) {
  return (
    <section className={className} {...props}>
      {children}
    </section>
  );
}
