import { motion, useReducedMotion } from 'framer-motion';
import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { HudLine } from '../primitives/HudLine';
import { MotionImage } from '../primitives/MotionImage';
import { MotionSection } from '../primitives/MotionSection';
import { SplitText } from '../primitives/SplitText';
import { testimonial, ctaCopy } from '../../data/content';
import { fadeUpVariants, VIEWPORT } from '../../lib/motion';
import { useBooking } from '../booking/BookingContext';

export function Testimonials() {
  const reduced = useReducedMotion();
  const fade = fadeUpVariants(reduced);
  const { openBooking } = useBooking();

  return (
    <section className="py-margin relative">
      <div className="max-w-4xl mx-auto px-gutter text-center space-y-16">
        <MotionSection className="space-y-8">
          <Icon name="format_quote" className="text-6xl text-primary/20" />
          <motion.blockquote
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="font-display text-display-lg font-light text-primary italic leading-relaxed"
          >
            {testimonial.quote}
          </motion.blockquote>
          <figure>
            <figcaption className="flex items-center justify-center gap-4">
              <span className="w-12 h-12 rounded-full overflow-hidden border border-secondary inline-block">
                <MotionImage
                  src={testimonial.image}
                  alt={testimonial.alt}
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
        </MotionSection>

        <HudLine className="my-12" />

        <div className="space-y-8 py-12">
          <h2 className="font-display font-bold text-primary text-[44px] sm:text-[56px] md:text-[64px] leading-[1.1] tracking-[0.05em]">
            <SplitText text={`${ctaCopy.heading} ${ctaCopy.heading2}`} className="justify-center" />
          </h2>
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <Button
              variant="solid"
              size="lg"
              className="font-display tracking-[0.05em]"
              onClick={() => openBooking()}
            >
              {ctaCopy.button}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
