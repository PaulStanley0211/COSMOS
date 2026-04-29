import { motion, useReducedMotion } from 'framer-motion';
import { GlassCard } from '../primitives/GlassCard';
import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { MotionSection } from '../primitives/MotionSection';
import { Stagger, StaggerItem } from '../primitives/Stagger';
import { pricingTiers, type PricingTier, type TierId } from '../../data/content';
import { SPRING_CARD } from '../../lib/motion';
import { useBooking } from '../booking/BookingContext';

const cardVariants = {
  rest: { y: 0, scale: 1 },
  hover: { y: -7, scale: 1.018, transition: SPRING_CARD },
};

function Tier({ tier }: { tier: PricingTier }) {
  const reduced = useReducedMotion();
  const { openBooking } = useBooking();

  return (
    <StaggerItem>
      <motion.div
        initial="rest"
        whileHover={reduced ? undefined : 'hover'}
        animate="rest"
        variants={reduced ? undefined : cardVariants}
        className="h-full"
      >
        <GlassCard
          padding="md"
          rounded="3xl"
          className={`flex flex-col h-full relative ${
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

          <Button
            variant={tier.popular ? 'solid' : 'outline'}
            size="md"
            className="mt-8 w-full font-display text-label-sm uppercase tracking-[0.2em]"
            onClick={() => openBooking(tier.id as TierId)}
          >
            {tier.cta}
          </Button>
        </GlassCard>
      </motion.div>
    </StaggerItem>
  );
}

export function Pricing() {
  return (
    <MotionSection className="py-margin px-gutter md:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-display text-display-lg text-primary">SELECT YOUR PASSAGE</h2>
      </div>
      <Stagger className="grid md:grid-cols-3 gap-8">
        {pricingTiers.map((tier) => (
          <Tier key={tier.id} tier={tier} />
        ))}
      </Stagger>
    </MotionSection>
  );
}
