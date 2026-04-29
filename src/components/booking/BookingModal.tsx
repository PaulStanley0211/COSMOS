import { cloneElement, useEffect, useId, useRef, useState, type FormEvent, type ReactElement } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Icon } from '../primitives/Icon';
import { Button } from '../primitives/Button';
import { useBooking } from './BookingContext';
import { tierOptions, type TierId } from '../../data/content';
import { EASE_STANDARD } from '../../lib/motion';

type Status = 'idle' | 'submitting' | 'success';

type FormState = {
  name: string;
  email: string;
  tier: TierId;
  notes: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';

const validate = (state: FormState): Errors => {
  const errors: Errors = {};
  if (state.name.trim().length < 2) errors.name = 'Please enter your full name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim()))
    errors.email = 'Please enter a valid email address';
  return errors;
};

export function BookingModal() {
  const { open, initialTier, closeBooking } = useBooking();
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    tier: initialTier ?? 'orbital',
    notes: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (open) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      setForm((prev) => ({
        name: '',
        email: '',
        tier: initialTier ?? prev.tier,
        notes: '',
      }));
      setErrors({});
      setStatus('idle');
    }
  }, [open, initialTier]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && status !== 'submitting') {
        e.preventDefault();
        closeBooking();
        return;
      }
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null);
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
  }, [open, status, closeBooking]);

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
    const id = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLElement>('input[name="name"]')
        ?.focus();
    }, 60);
    return () => window.clearTimeout(id);
  }, [open]);

  const handleClose = () => {
    if (status === 'submitting') return;
    closeBooking();
    triggerRef.current?.focus?.();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const inputClass =
    'w-full bg-transparent border border-white/15 rounded-md px-4 py-3 min-h-[44px] font-body text-body-md text-primary placeholder:text-primary/30 focus:outline-none focus:border-secondary focus:shadow-[0_0_0_4px_rgba(192,193,255,0.18)] transition-colors';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="booking-backdrop"
          className="fixed inset-0 z-modal flex items-start md:items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={handleClose}
            className="absolute inset-0 bg-void/80 backdrop-blur-glass-heavy w-full h-full"
            tabIndex={-1}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="relative liquid-glass-strong rounded-2xl w-full max-w-lg p-glass max-h-[calc(100dvh-2rem)] overflow-y-auto mt-20 md:mt-0"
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
            <button
              type="button"
              aria-label="Close"
              onClick={handleClose}
              disabled={status === 'submitting'}
              className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-md text-primary/60 hover:text-primary hover:bg-white/10 transition-colors disabled:opacity-40"
            >
              <Icon name="close" className="text-2xl" />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              {status !== 'success' ? (
                <motion.div
                  key="form"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2
                    id={titleId}
                    className="font-display text-display-md text-primary tracking-[0.05em]"
                  >
                    INITIATE BOOKING
                  </h2>
                  <p
                    id={descId}
                    className="font-body text-body-md text-on-surface-variant mt-2"
                  >
                    Reserve your seat. A flight director will contact you within 24 hours
                    to confirm your itinerary.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5 mt-8" noValidate>
                    <Field
                      label="Full name"
                      error={errors.name}
                      input={
                        <input
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          className={inputClass}
                        />
                      }
                    />
                    <Field
                      label="Email"
                      error={errors.email}
                      input={
                        <input
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={inputClass}
                        />
                      }
                    />
                    <Field
                      label="Passage"
                      input={
                        <select
                          name="tier"
                          value={form.tier}
                          onChange={(e) => updateField('tier', e.target.value as TierId)}
                          className={`${inputClass} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat`}
                          style={{
                            backgroundImage:
                              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23c4c7c8'%3E%3Cpath d='M5.25 7.5L10 12.25 14.75 7.5z'/%3E%3C/svg%3E\")",
                          }}
                        >
                          {tierOptions.map((option) => (
                            <option key={option.id} value={option.id} className="bg-surface text-primary">
                              {option.name}
                            </option>
                          ))}
                        </select>
                      }
                    />
                    <Field
                      label="Notes (optional)"
                      input={
                        <textarea
                          name="notes"
                          rows={3}
                          value={form.notes}
                          onChange={(e) => updateField('notes', e.target.value)}
                          className={`${inputClass} resize-none`}
                          placeholder="Any preferences for cabin, dates, or party size?"
                        />
                      }
                    />

                    <Button
                      type="submit"
                      variant="solid"
                      size="md"
                      disabled={status === 'submitting'}
                      className="w-full font-display text-label-sm uppercase tracking-[0.2em]"
                    >
                      {status === 'submitting' ? (
                        <span className="inline-flex items-center gap-2">
                          <Icon name="progress_activity" className="text-xl animate-spin" />
                          TRANSMITTING…
                        </span>
                      ) : (
                        'CONFIRM BOOKING'
                      )}
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_STANDARD }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={reduced ? { scale: 1 } : { scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.05 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/20 border border-secondary/40 mx-auto mb-6"
                  >
                    <Icon name="check_circle" filled className="text-secondary text-4xl" />
                  </motion.div>
                  <h3
                    id={titleId}
                    className="font-display text-display-md text-primary tracking-[0.05em]"
                  >
                    DEPARTURE CONFIRMED
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant mt-3 max-w-sm mx-auto">
                    A confirmation has been queued. Expect a transmission from mission
                    control within 24 hours.
                  </p>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={handleClose}
                    className="mt-8 font-display text-label-sm uppercase tracking-[0.2em]"
                  >
                    CLOSE
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type FieldInputProps = {
  id?: string;
  'aria-describedby'?: string;
};

function Field({
  label,
  input,
  error,
}: {
  label: string;
  input: ReactElement<FieldInputProps>;
  error?: string;
}) {
  const id = useId();
  const errorId = useId();
  const cloned = cloneElement(input, {
    id,
    'aria-describedby': error ? errorId : undefined,
  });
  return (
    <label htmlFor={id} className="block">
      <span className="font-display text-label-sm uppercase tracking-[0.15em] text-primary/60">
        {label}
      </span>
      <div className="mt-2">{cloned}</div>
      {error && (
        <span
          id={errorId}
          role="alert"
          className="block mt-2 font-body text-label-sm text-error"
        >
          {error}
        </span>
      )}
    </label>
  );
}
