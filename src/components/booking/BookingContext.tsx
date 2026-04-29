import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { TierId } from '../../data/content';

type BookingState = {
  open: boolean;
  initialTier?: TierId;
  openBooking: (initialTier?: TierId) => void;
  closeBooking: () => void;
};

const BookingCtx = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [initialTier, setInitialTier] = useState<TierId | undefined>(undefined);

  const openBooking = useCallback((tier?: TierId) => {
    setInitialTier(tier);
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setOpen(false);
  }, []);

  const value = useMemo(
    () => ({ open, initialTier, openBooking, closeBooking }),
    [open, initialTier, openBooking, closeBooking],
  );

  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider');
  return ctx;
}
