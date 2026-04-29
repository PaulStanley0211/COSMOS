import { motion, useReducedMotion } from 'framer-motion';
import { MotionSection } from '../primitives/MotionSection';
import { Stagger, StaggerArticle } from '../primitives/Stagger';
import { destinations, type Destination } from '../../data/content';
import { SPRING_CARD } from '../../lib/motion';

const cardHoverVariants = {
  rest: { y: 0, scale: 1 },
  hover: { y: -7, scale: 1.018, transition: SPRING_CARD },
};

const imageHoverVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.1, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

function DestinationCard({ dest }: { dest: Destination }) {
  const reduced = useReducedMotion();
  return (
    <StaggerArticle
      initial="rest"
      whileHover={reduced ? undefined : 'hover'}
      animate="rest"
      className={`relative rounded-3xl overflow-hidden h-72 md:h-full ${
        dest.span === 'wide' ? 'md:col-span-2' : ''
      }`}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        variants={reduced ? undefined : cardHoverVariants}
      />
      <motion.img
        src={dest.image}
        alt={dest.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
        variants={reduced ? undefined : imageHoverVariants}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <p className="font-display text-label-sm text-secondary">{dest.tagline}</p>
        <h3 className="font-display text-display-md font-bold text-primary mt-1">{dest.name}</h3>
      </div>
    </StaggerArticle>
  );
}

export function Destinations() {
  return (
    <MotionSection
      id="destinations"
      className="py-margin px-gutter md:px-16 max-w-7xl mx-auto scroll-mt-24"
    >
      <h2 className="font-display text-display-lg text-primary mb-12">CHARTED WORLDS</h2>
      <Stagger className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-fr gap-4 md:h-[600px]">
        {destinations.map((dest) => (
          <DestinationCard key={dest.id} dest={dest} />
        ))}
      </Stagger>
    </MotionSection>
  );
}
