import { GlassCard } from '../primitives/GlassCard';
import { MotionImage } from '../primitives/MotionImage';
import { MotionSection } from '../primitives/MotionSection';
import { experiences, type ExperienceRow } from '../../data/content';

function ExperienceItem({ row }: { row: ExperienceRow }) {
  return (
    <MotionSection
      className={`flex flex-col items-center gap-16 ${
        row.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
    >
      <div className="flex-1 space-y-6">
        <span className="font-display text-label-sm uppercase tracking-widest text-secondary">
          {row.index} / {row.category}
        </span>
        <h3 className="font-display text-display-lg font-bold text-primary">{row.title}</h3>
        <p className="font-body text-body-lg text-primary/70">{row.body}</p>
      </div>
      <div className="flex-1 w-full">
        <GlassCard padding="none" rounded="3xl" className="p-2">
          <MotionImage
            src={row.image}
            alt={row.alt}
            className="rounded-2xl w-full h-80 object-cover"
          />
        </GlassCard>
      </div>
    </MotionSection>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="py-margin relative overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 nebula-glow opacity-10 pointer-events-none" aria-hidden />
      <div className="px-gutter md:px-16 max-w-7xl mx-auto space-y-24">
        {experiences.map((row) => (
          <ExperienceItem key={row.index} row={row} />
        ))}
      </div>
    </section>
  );
}
