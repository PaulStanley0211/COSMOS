import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '../primitives/Button';
import { navLinks } from '../../data/content';
import { EASE_STANDARD } from '../../lib/motion';
import { useBooking } from '../booking/BookingContext';

type Props = {
  open: boolean;
  onClose: () => void;
  activeHref: string;
  onNavigate: (href: string) => void;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input, select, textarea';

export function MobileMenu({ open, onClose, activeHref, onNavigate }: Props) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const { openBooking } = useBooking();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => !el.hasAttribute('aria-hidden') && el.offsetParent !== null,
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => firstLinkRef.current?.focus(), 50);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches && open) onClose();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu-backdrop"
          className="fixed inset-0 z-modal md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="absolute inset-0 bg-void/80 backdrop-blur-glass-heavy w-full h-full"
            tabIndex={-1}
          />
          <motion.div
            ref={panelRef}
            className="liquid-glass-strong absolute inset-x-4 top-20 rounded-2xl p-glass"
            role="dialog"
            aria-modal="true"
            aria-label="Primary navigation"
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, filter: 'blur(4px)', y: -6 }
            }
            transition={{ duration: 0.3, ease: EASE_STANDARD }}
          >
            <nav aria-label="Primary">
              <ul className="space-y-1">
                {navLinks.map((link, i) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => {
                          onNavigate(link.href);
                          onClose();
                        }}
                        className={`block min-h-[44px] py-3 px-4 font-display text-display-md uppercase tracking-[0.15em] rounded-md transition-colors ${
                          isActive
                            ? 'text-primary bg-white/10'
                            : 'text-primary/70 hover:text-primary hover:bg-white/5'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="pt-6 mt-6 border-t border-white/10">
                <Button
                  variant="solid"
                  size="md"
                  className="w-full font-display text-label-sm uppercase tracking-[0.2em]"
                  onClick={() => {
                    onClose();
                    openBooking();
                  }}
                >
                  BOOK JOURNEY
                </Button>
              </div>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
