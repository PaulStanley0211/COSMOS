import { GlassCard } from '../primitives/GlassCard';
import { Icon } from '../primitives/Icon';
import { safetyMetrics, safetyChips, safetyQuote } from '../../data/content';

export function SafetyTech() {
  return (
    <section className="py-margin px-gutter md:px-16 bg-void">
      <div className="max-w-7xl mx-auto">
        <GlassCard padding="lg" rounded="3xl" className="border-white/5">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <h2 className="font-display text-display-lg text-primary">TECH SCHEMATICS</h2>

              <ul className="space-y-6" role="list">
                {safetyMetrics.map((metric) => (
                  <li key={metric.label}>
                    <div className="flex justify-between font-body text-body-md text-primary/60 mb-2">
                      <span>{metric.label}</span>
                      <span>{metric.display}</span>
                    </div>
                    <div
                      className="h-[2px] bg-white/10 w-full overflow-hidden"
                      role="presentation"
                      aria-hidden
                    >
                      <div
                        className="h-full bg-secondary"
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <p className="font-body text-body-md text-primary/50 leading-relaxed italic">
                {safetyQuote}
              </p>
            </div>

            <div className="relative flex items-center justify-center">
              <Icon
                name="biotech"
                className="absolute text-[200px] text-primary/10 opacity-20"
              />
              <div className="relative z-raised grid grid-cols-2 gap-4">
                {safetyChips.map((chip) => (
                  <GlassCard
                    key={chip.label}
                    padding="sm"
                    rounded="md"
                    className="text-center"
                  >
                    <p className="font-display text-display-md text-secondary font-bold">
                      {chip.value}
                    </p>
                    <p className="font-display text-label-xs uppercase text-primary/40 mt-1">
                      {chip.label}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
