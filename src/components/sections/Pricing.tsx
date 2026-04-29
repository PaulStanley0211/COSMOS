import { GlassCard } from '../primitives/GlassCard';
import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { pricingTiers, type PricingTier } from '../../data/content';

function Tier({ tier }: { tier: PricingTier }) {
  return (
    <GlassCard
      padding="md"
      rounded="3xl"
      className={`flex flex-col group relative ${
        tier.popular ? 'border-secondary/40 overflow-hidden' : 'hover:border-secondary/50 transition-colors'
      }`}
    >
      {tier.popular && (
        <span className="absolute top-4 right-4 bg-secondary text-on-secondary text-label-xs font-display font-bold px-3 py-1 rounded-full">
          POPULAR
        </span>
      )}

      <h3 className="font-display text-display-md text-primary">{tier.name}</h3>
      <p className="font-display text-secondary font-bold mt-4">
        <span className="text-display-md">{tier.price}</span>{' '}
        <span className="text-body-md font-normal text-primary/40">{tier.unit}</span>
      </p>

      <hr className="border-white/10 my-8" />

      <ul className="flex-grow space-y-4 font-body text-body-md text-primary/70" role="list">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Icon name="done" className="text-secondary" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {tier.popular ? (
        <Button variant="solid" size="md" className="mt-8 w-full font-display text-label-sm uppercase tracking-[0.2em]">
          {tier.cta}
        </Button>
      ) : (
        <Button variant="outline" size="md" className="mt-8 w-full font-display text-label-sm uppercase tracking-[0.2em]">
          {tier.cta}
        </Button>
      )}
    </GlassCard>
  );
}

export function Pricing() {
  return (
    <section className="py-margin px-gutter md:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-display text-display-lg text-primary">SELECT YOUR PASSAGE</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {pricingTiers.map((tier) => (
          <Tier key={tier.id} tier={tier} />
        ))}
      </div>
    </section>
  );
}
