import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { SplitText } from '../primitives/SplitText';
import { heroCopy, heroImage } from '../../data/content';
import { fadeUpVariants, splitWordVariants, STAGGER, EASE_OVERSHOOT } from '../../lib/motion';
import { useBooking } from '../booking/BookingContext';

const scrollToFleet = () => {
  document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { openBooking } = useBooking();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '60%']);
  const fgY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '15%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 1.08]);

  const eyebrowVariants = fadeUpVariants(reduced);
  const wordVariants = splitWordVariants(reduced);

  const line1Words = heroCopy.line1.split(' ');
  const totalLine1 = line1Words.length;

  return (
    <section
      ref={ref}
      id="top"
      style={{ position: 'relative' }}
      className="relative h-[100svh] min-h-[640px] w-full flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ y: bgY, scale: heroScale }}
        className="absolute inset-0 z-base will-change-transform"
        aria-hidden
      >
        <motion.video
          src="/hero-bg.mp4"
          poster={heroImage}
          autoPlay={!reduced}
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-70"
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1, filter: 'blur(8px)' }}
          animate={reduced ? { opacity: 0.7 } : { opacity: 0.7, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease: EASE_OVERSHOOT }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: fgY }}
        className="relative z-raised text-center px-gutter max-w-5xl will-change-transform"
      >
        <motion.p
          variants={eyebrowVariants}
          initial="hidden"
          animate="show"
          className="font-display text-label-sm uppercase tracking-[0.5em] text-secondary opacity-80 mb-4"
        >
          {heroCopy.eyebrow}
        </motion.p>

        <h1 className="font-display font-light text-primary leading-[1.1] tracking-[0.05em] text-[44px] sm:text-[56px] md:text-[64px] mb-8">
          <SplitText
            text={heroCopy.line1}
            className="justify-center"
            mode="mount"
            baseDelay={0.2}
          />
          <SplitText
            text={heroCopy.line2}
            className="justify-center font-bold tracking-[0.2em]"
            mode="mount"
            baseDelay={0.2}
            staggerStart={totalLine1}
          />
        </h1>

        <motion.div
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.2 + (totalLine1 + heroCopy.line2.split(' ').length) * STAGGER.word,
              },
            },
          }}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={wordVariants}>
            <Button variant="glass" size="lg" className="group" onClick={() => openBooking()}>
              {heroCopy.primaryCta}
              <Icon
                name="arrow_forward"
                className="text-2xl transition-transform group-hover:translate-x-1"
              />
            </Button>
          </motion.div>
          <motion.div variants={wordVariants}>
            <Button variant="ghost" size="sm" onClick={scrollToFleet}>
              {heroCopy.secondaryCta}
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="block animate-bounce">
          <Icon name="expand_more" className="text-primary/30 text-4xl" />
        </span>
      </motion.div>
    </section>
  );
}
