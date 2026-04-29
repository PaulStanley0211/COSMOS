type HudLineProps = {
  className?: string;
};

export function HudLine({ className = '' }: HudLineProps) {
  return <div className={`hud-line ${className}`} role="presentation" aria-hidden />;
}
