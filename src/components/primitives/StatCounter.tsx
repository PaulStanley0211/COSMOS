type StatCounterProps = {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
};

export function StatCounter({ value, suffix = '', decimals = 0, className = '' }: StatCounterProps) {
  const formatted = value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span className={className}>
      {formatted}
      {suffix}
    </span>
  );
}
