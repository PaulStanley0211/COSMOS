import { GlassCard } from '../primitives/GlassCard';
import { StatCounter } from '../primitives/StatCounter';
import { missionCopy, missionImage, missionStats } from '../../data/content';

export function Mission() {
  return (
    <section
      id="mission"
      className="py-margin px-gutter md:px-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center scroll-mt-24"
    >
      <div className="space-y-8">
        <h2 className="font-display text-display-lg text-primary border-l-2 border-secondary pl-6">
          {missionCopy.heading}
        </h2>
        <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
          {missionCopy.body}
        </p>
        <dl className="grid grid-cols-2 gap-8 pt-8">
          {missionStats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <dd className="font-display text-display-md text-primary font-bold">
                <StatCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={'decimals' in stat ? stat.decimals : 0}
                />
              </dd>
              <dt className="font-display text-label-sm uppercase text-primary/50">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative">
        <div className="absolute inset-0 nebula-glow blur-glass-heavy opacity-30" aria-hidden />
        <GlassCard padding="none" rounded="3xl" className="overflow-hidden p-2 rotate-2">
          <img
            src={missionImage}
            alt={missionCopy.imageAlt}
            loading="lazy"
            decoding="async"
            className="rounded-2xl w-full aspect-square object-cover"
          />
        </GlassCard>
      </div>
    </section>
  );
}
