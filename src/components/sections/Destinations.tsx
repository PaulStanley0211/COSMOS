import { destinations, type Destination } from '../../data/content';

function DestinationCard({ dest }: { dest: Destination }) {
  return (
    <article
      className={`group relative rounded-3xl overflow-hidden h-72 md:h-full ${
        dest.span === 'wide' ? 'md:col-span-2' : ''
      }`}
    >
      <img
        src={dest.image}
        alt={dest.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <p className="font-display text-label-sm text-secondary">{dest.tagline}</p>
        <h3 className="font-display text-display-md font-bold text-primary mt-1">{dest.name}</h3>
      </div>
    </article>
  );
}

export function Destinations() {
  return (
    <section
      id="destinations"
      className="py-margin px-gutter md:px-16 max-w-7xl mx-auto scroll-mt-24"
    >
      <h2 className="font-display text-display-lg text-primary mb-12">CHARTED WORLDS</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-fr gap-4 md:h-[600px]">
        {destinations.map((dest) => (
          <DestinationCard key={dest.id} dest={dest} />
        ))}
      </div>
    </section>
  );
}
