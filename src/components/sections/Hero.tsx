import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { SplitText } from '../primitives/SplitText';
import { heroCopy, heroImage } from '../../data/content';

export function Hero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[640px] w-full flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-base">
        <img
          src={heroImage}
          alt="Sleek futuristic spacecraft ascending from Earth's atmosphere into deep space, glowing engine thrusters"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="relative z-raised text-center px-gutter max-w-5xl">
        <p className="font-display text-label-sm uppercase tracking-[0.5em] text-secondary opacity-80 mb-4">
          {heroCopy.eyebrow}
        </p>

        <h1 className="font-display font-light text-primary leading-[1.1] tracking-[0.05em] text-[44px] sm:text-[56px] md:text-[64px] mb-8">
          <SplitText text={heroCopy.line1} className="justify-center" />
          <SplitText
            text={heroCopy.line2}
            className="justify-center font-bold tracking-[0.2em]"
          />
        </h1>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <Button variant="glass" size="lg" className="group">
            {heroCopy.primaryCta}
            <Icon
              name="arrow_forward"
              className="text-2xl transition-transform group-hover:translate-x-1"
            />
          </Button>
          <Button variant="ghost" size="sm">
            {heroCopy.secondaryCta}
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden>
        <Icon name="expand_more" className="text-primary/30 text-4xl" />
      </div>
    </section>
  );
}
