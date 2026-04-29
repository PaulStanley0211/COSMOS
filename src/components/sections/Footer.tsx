import { motion, useReducedMotion } from 'framer-motion';
import { fadeUpVariants, VIEWPORT } from '../../lib/motion';
import { footerLinks, copyright } from '../../data/content';

export function Footer() {
  const reduced = useReducedMotion();
  return (
    <motion.footer
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={fadeUpVariants(reduced)}
      className="w-full border-t border-white/10 py-12 bg-black/40 backdrop-blur-glass-heavy"
    >
      <div className="flex flex-col md:flex-row justify-between items-center px-8 md:px-16 max-w-7xl mx-auto gap-8">
        <div className="font-display text-display-md font-black text-primary">COSMOS</div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-8 font-display text-label-xs uppercase tracking-widest text-primary/40"
        >
          {footerLinks.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} className="hover:text-primary transition-colors">
              {label}
            </a>
          ))}
        </nav>

        <div className="font-display text-label-xs uppercase tracking-widest text-primary/40">
          {copyright}
        </div>
      </div>
    </motion.footer>
  );
}
