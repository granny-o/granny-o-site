"use client";

import { addGift } from "@/lib/cart-store";
import { formatPrice, type Gift } from "@/lib/catalog";

export function GiftCard({ gift }: { gift: Gift }) {
  const headingId = `gift-${gift.id}`;
  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
          Ships nationwide
        </span>
        <span className="text-xs font-medium uppercase tracking-wider text-stone-500">
          {gift.category}
        </span>
      </div>
      <h3 id={headingId} className="mt-3 text-lg font-semibold">
        {gift.name}
      </h3>
      <p className="mt-2 text-sm text-stone-600">{gift.description}</p>
      {gift.callout && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
          <p className="font-medium">{gift.callout}</p>
          {gift.calloutNote && <p className="mt-1">{gift.calloutNote}</p>}
        </div>
      )}
      <div className="mt-auto pt-4">
        <p className="text-2xl font-bold">{formatPrice(gift.price)}</p>
        <button
          type="button"
          onClick={() => addGift(gift.id)}
          aria-describedby={headingId}
          className="mt-3 w-full rounded-full bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          Add to demo cart
        </button>
        <p className="mt-2 text-xs text-stone-500">
          Demo checkout. No real card is charged.
        </p>
      </div>
    </article>
  );
}
