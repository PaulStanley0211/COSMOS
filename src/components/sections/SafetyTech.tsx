import { motion, useReducedMotion } from 'framer-motion';
import { GlassCard } from '../primitives/GlassCard';
import { Icon } from '../primitives/Icon';
import { MotionSection } from '../primitives/MotionSection';
import { Stagger, StaggerItem } from '../primitives/Stagger';
import { StatCounter } from '../primitives/StatCounter';
import { safetyMetrics, safetyChips, safetyQuote } from '../../data/content';
import { EASE_SHARP, VIEWPORT } from '../../lib/motion';

function MetricBar({ label, display, value }: (typeof safetyMetrics)[number]) {
  const reduced = useReducedMotion();
  return (
    <StaggerItem role="listitem">
      <div className="flex justify-between font-body text-body-md text-primary/60 mb-2">
        <span>{label}</span>
        <span>{display}</span>
      </div>
      <div
        className="h-[2px] bg-white/10 w-full overflow-hidden"
        role="presentation"
        aria-hidden
      >
        <motion.div
          className="h-full bg-secondary origin-left"
          initial={reduced ? { scaleX: value / 100 } : { scaleX: 0 }}
          whileInView={{ scaleX: value / 100 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.2, ease: EASE_SHARP, delay: 0.1 }}
          style={{ width: '100%' }}
        />
      </div>
    </StaggerItem>
  );
}

const numericFromValue = (value: string): { num?: number; suffix?: string; decimals?: number } => {
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return {};
  const num = Number(match[1]);
  if (Number.isNaN(num)) return {};
  const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
  return { num, suffix: match[2], decimals };
};

function ChipValue({ value }: { value: string }) {
  const parsed = numericFromValue(value);
  if (parsed.num === undefined) return <>{value}</>;
  return <StatCounter value={parsed.num} suffix={parsed.suffix} decimals={parsed.decimals} />;
}

export function SafetyTech() {
  return (
    <MotionSection className="py-margin px-gutter md:px-16 bg-void">
      <div className="max-w-7xl mx-auto">
        <GlassCard padding="lg" rounded="3xl" className="border-white/5">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <h2 className="font-display text-display-lg text-primary">TECH SCHEMATICS</h2>

              <Stagger role="list" className="space-y-6">
                {safetyMetrics.map((metric) => (
                  <MetricBar key={metric.label} {...metric} />
                ))}
              </Stagger>

              <p className="font-body text-body-md text-primary/50 leading-relaxed italic">
                {safetyQuote}
              </p>
            </div>

            <div className="relative flex items-center justify-center">
              <Icon
                name="biotech"
                className="absolute text-[200px] text-primary/10 opacity-20"
              />
              <Stagger className="relative z-raised grid grid-cols-2 gap-4">
                {safetyChips.map((chip) => (
                  <StaggerItem key={chip.label}>
                    <GlassCard padding="sm" rounded="md" className="text-center">
                      <p className="font-display text-display-md text-secondary font-bold">
                        <ChipValue value={chip.value} />
                      </p>
                      <p className="font-display text-label-xs uppercase text-primary/40 mt-1">
                        {chip.label}
                      </p>
                    </GlassCard>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </GlassCard>
      </div>
    </MotionSection>
  );
}
