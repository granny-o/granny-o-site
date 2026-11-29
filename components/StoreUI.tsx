"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ReservationTarget = { plantId: string; species?: string } | null;

type StoreUI = {
  checkoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  reservation: ReservationTarget;
  openReservation: (plantId: string, species?: string) => void;
  closeReservation: () => void;
};

const StoreUIContext = createContext<StoreUI | null>(null);

export function StoreUIProvider({ children }: { children: React.ReactNode }) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [reservation, setReservation] = useState<ReservationTarget>(null);

  const openCheckout = useCallback(() => setCheckoutOpen(true), []);
  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);
  const openReservation = useCallback(
    (plantId: string, species?: string) => setReservation({ plantId, species }),
    [],
  );
  const closeReservation = useCallback(() => setReservation(null), []);

  const value = useMemo(
    () => ({
      checkoutOpen,
      openCheckout,
      closeCheckout,
      reservation,
      openReservation,
      closeReservation,
    }),
    [checkoutOpen, openCheckout, closeCheckout, reservation, openReservation, closeReservation],
  );

  return (
    <StoreUIContext.Provider value={value}>{children}</StoreUIContext.Provider>
  );
}

export function useStoreUI(): StoreUI {
  const ctx = useContext(StoreUIContext);
  if (!ctx) throw new Error("useStoreUI must be used inside StoreUIProvider");
  return ctx;
}
