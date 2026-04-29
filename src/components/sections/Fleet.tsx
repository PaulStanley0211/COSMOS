import { GlassCard } from '../primitives/GlassCard';
import { Icon } from '../primitives/Icon';
import { fleetShips, type FleetShip } from '../../data/content';

function FleetCard({ ship }: { ship: FleetShip }) {
  return (
    <GlassCard
      padding="md"
      rounded="2xl"
      className={`space-y-6 transition-transform duration-500 ${
        ship.highlight ? 'border-secondary/30 bg-white/10' : ''
      }`}
    >
      <Icon name={ship.icon} className="text-secondary text-5xl" />
      <h3 className="font-display text-display-md text-primary">{ship.name}</h3>
      <p className="font-body text-body-md text-on-surface-variant">{ship.description}</p>
      <ul className="font-display text-label-sm space-y-2 text-primary/40">
        {ship.specs.map((spec) => (
          <li key={spec} className="flex items-center gap-2">
            <Icon name="check" className="text-[14px]" />
            <span>{spec}</span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}

export function Fleet() {
  return (
    <section
      id="fleet"
      className="py-margin px-gutter md:px-16 bg-surface-container-low/30 backdrop-blur-sm scroll-mt-24"
    >
      <div className="text-center mb-16">
        <h2 className="font-display text-display-lg text-primary uppercase tracking-widest">
          The Fleet
        </h2>
        <p className="font-display text-label-sm text-secondary mt-2">
          ENGINEERED FOR SUPREMACY
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {fleetShips.map((ship) => (
          <FleetCard key={ship.id} ship={ship} />
        ))}
      </div>
    </section>
  );
}
