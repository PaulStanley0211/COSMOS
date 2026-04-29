import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { HudLine } from '../primitives/HudLine';
import { testimonial, ctaCopy } from '../../data/content';

export function Testimonials() {
  return (
    <section className="py-margin relative">
      <div className="max-w-4xl mx-auto px-gutter text-center space-y-16">
        <figure className="space-y-8">
          <Icon name="format_quote" className="text-6xl text-primary/20" />
          <blockquote className="font-display text-display-lg font-light text-primary italic leading-relaxed">
            {testimonial.quote}
          </blockquote>
          <figcaption className="flex items-center justify-center gap-4">
            <span className="w-12 h-12 rounded-full overflow-hidden border border-secondary inline-block">
              <img
                src={testimonial.image}
                alt={testimonial.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </span>
            <div className="text-left">
              <p className="font-display font-bold text-primary">{testimonial.name}</p>
              <p className="font-display text-label-xs tracking-widest text-primary/40">
                {testimonial.title}
              </p>
            </div>
          </figcaption>
        </figure>

        <HudLine className="my-12" />

        <div className="space-y-8 py-12">
          <h2 className="font-display font-bold text-primary text-[44px] sm:text-[56px] md:text-[64px] leading-[1.1] tracking-[0.05em]">
            {ctaCopy.heading} <br />
            {ctaCopy.heading2}
          </h2>
          <Button variant="solid" size="lg" className="font-display tracking-[0.05em]">
            {ctaCopy.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
