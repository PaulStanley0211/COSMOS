import { useState } from 'react';
import { motion } from 'framer-motion';
import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { navLinks } from '../../data/content';

export function Header() {
  const [activeHref, setActiveHref] = useState<string>('#mission');

  return (
    <header className="fixed top-0 inset-x-0 z-overlay border-b border-white/20 bg-black/20 backdrop-blur-glass">
      <div className="flex justify-between items-center px-8 md:px-16 py-4">
        <a href="#top" className="flex items-center gap-3" aria-label="Cosmos home">
          <Icon name="rocket_launch" filled className="text-primary text-2xl" />
          <span className="font-display text-display-md font-bold tracking-tighter text-primary text-glow">
            COSMOS
          </span>
        </a>

        <nav
          className="hidden md:flex gap-8 font-display text-label-sm uppercase tracking-[0.2em]"
          aria-label="Primary"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative pb-1 transition-colors ${
                  isActive ? 'text-primary' : 'text-primary/60 hover:text-primary'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {!isActive && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-[250ms]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <Button variant="glass" size="sm" className="hidden md:inline-flex">
          BOOK JOURNEY
        </Button>
      </div>
    </header>
  );
}
