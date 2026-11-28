"use client";

import { useCart } from "@/lib/cart-store";
import { useStoreUI } from "./StoreUI";

export function CartButton() {
  const cart = useCart();
  const { openCheckout } = useStoreUI();
  const count =
    Object.values(cart.gifts).reduce((a, b) => a + b, 0) +
    cart.reservations.reduce((a, r) => a + r.qty, 0);

  return (
    <button
      type="button"
      onClick={openCheckout}
      aria-haspopup="dialog"
      aria-controls="demo-checkout"
      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
        <circle cx="10" cy="20" r="1.5" />
        <circle cx="17" cy="20" r="1.5" />
      </svg>
      <span>Demo cart</span>
      <span
        aria-live="polite"
        className="rounded-full bg-amber-700 px-2 py-0.5 text-xs text-white"
      >
        <span className="sr-only">items: </span>
        {count}
      </span>
    </button>
  );
}
