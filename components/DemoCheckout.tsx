"use client";

import { useState } from "react";
import {
  clearGifts,
  removeReservation,
  setGiftQty,
  useCart,
} from "@/lib/cart-store";
import {
  DEMO_PREVIEW_SENTENCE,
  formatMoney,
  formatPrice,
  GIFTS,
  PLANTS,
  SHIP_BY_SENTENCE,
  shippingFor,
} from "@/lib/catalog";
import { Modal } from "./Modal";
import { useStoreUI } from "./StoreUI";

// Simulated Demo Checkout. No real card data is collected, stored or sent:
// the card number is a fixed, read-only demo value and nothing leaves the page.

const DEMO_CARD = "•••• •••• •••• 4242";
const DEMO_EXPIRY = "12/30";
const DEMO_CVC = "123";

type Step = "cart" | "shipping" | "payment" | "confirm";
type Receipt = {
  ref: string;
  lines: { name: string; qty: number; price: number }[];
  subtotal: number;
  shipping: number;
};

const inputClass =
  "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-700 read-only:bg-stone-100";
const primaryBtn =
  "rounded-full bg-amber-700 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 disabled:opacity-50";
const secondaryBtn =
  "rounded-full border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700";

function makeDemoRef(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  return (
    "DEMO-" +
    Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase()
  );
}

function expiryOk(v: string): boolean {
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v.trim());
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

export function DemoCheckout() {
  const { checkoutOpen, closeCheckout } = useStoreUI();
  const [step, setStep] = useState<Step>("cart");
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  function close() {
    closeCheckout();
    if (step === "confirm") {
      setStep("cart");
      setReceipt(null);
    }
  }

  function goTo(hash: string) {
    close();
    // Let the dialog close before jumping to the section.
    window.setTimeout(() => {
      window.location.hash = hash;
    }, 0);
  }

  return (
    <Modal id="demo-checkout" open={checkoutOpen} onClose={close} labelledBy="checkout-title">
      <div className="sticky top-0 z-10 border-b border-amber-300 bg-amber-100 px-6 py-3 text-amber-950">
        <p className="inline-block rounded-full bg-amber-800 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Simulated Demo Checkout — No Real Card Charged
        </p>
        <p className="mt-2 text-sm font-semibold">Demo checkout: no real card is charged.</p>
        <p className="mt-1 text-xs">{DEMO_PREVIEW_SENTENCE}</p>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="checkout-title" className="text-2xl font-bold">
            {step === "cart" && "Demo cart"}
            {step === "shipping" && "Shipping details"}
            {step === "payment" && "Payment (demo)"}
            {step === "confirm" && "Demo order complete"}
          </h2>
          <button
            type="button"
            onClick={close}
            className="rounded-full px-3 py-1 text-sm font-semibold text-stone-700 hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-amber-700"
          >
            Close<span className="sr-only"> demo checkout</span>
          </button>
        </div>
        {step !== "confirm" && <StepIndicator step={step} />}
        {step === "cart" && (
          <CartStep onContinue={() => setStep("shipping")} onKeepShopping={() => goTo("gifts")} />
        )}
        {step === "shipping" && <ShippingStep onContinue={() => setStep("payment")} />}
        {step === "payment" && (
          <PaymentStep
            onPlaced={(r) => {
              setReceipt(r);
              setStep("confirm");
            }}
          />
        )}
        {step === "confirm" && receipt && (
          <ConfirmStep receipt={receipt} onWaitlist={() => goTo("waitlist")} onShop={() => goTo("gifts")} />
        )}
      </div>
    </Modal>
  );
}

function StepIndicator({ step }: { step: Step }) {
  const steps: { id: Step; label: string }[] = [
    { id: "cart", label: "Cart" },
    { id: "shipping", label: "Shipping details" },
    { id: "payment", label: "Payment (demo)" },
  ];
  return (
    <ol className="mt-3 flex flex-wrap gap-2 text-xs" aria-label="Checkout steps">
      {steps.map((s, i) => (
        <li
          key={s.id}
          aria-current={s.id === step ? "step" : undefined}
          className={
            s.id === step
              ? "rounded-full bg-stone-900 px-3 py-1 font-semibold text-white"
              : "rounded-full bg-stone-200 px-3 py-1 text-stone-700"
          }
        >
          Step {i + 1}: {s.label}
        </li>
      ))}
    </ol>
  );
}

function useGiftTotals() {
  const cart = useCart();
  const lines = GIFTS.filter((g) => (cart.gifts[g.id] ?? 0) > 0).map((g) => ({
    gift: g,
    qty: cart.gifts[g.id],
  }));
  const subtotal = lines.reduce((a, l) => a + l.gift.price * l.qty, 0);
  return { cart, lines, subtotal, shipping: shippingFor(subtotal) };
}

function CartStep({ onContinue, onKeepShopping }: { onContinue: () => void; onKeepShopping: () => void }) {
  const { cart, lines, subtotal, shipping } = useGiftTotals();
  const empty = lines.length === 0 && cart.reservations.length === 0;

  if (empty) {
    return (
      <div className="mt-6">
        <p className="text-stone-700">Your demo cart is empty.</p>
        <button type="button" onClick={onKeepShopping} className={`mt-4 ${primaryBtn}`}>
          Shop Monarch gifts
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-6">
      {lines.length > 0 && (
        <section aria-labelledby="cart-gifts-h">
          <h3 id="cart-gifts-h" className="flex flex-wrap items-center gap-2 text-sm font-semibold uppercase tracking-wider text-stone-600">
            Holiday Gifts
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs normal-case tracking-normal text-amber-900">
              Ships nationwide
            </span>
          </h3>
          <ul className="mt-2 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {lines.map(({ gift, qty }) => (
              <li key={gift.id} className="flex flex-wrap items-center gap-3 p-3 text-sm" data-testid={`cart-line-${gift.id}`}>
                <span className="min-w-0 flex-1 font-medium">{gift.name}</span>
                <span className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setGiftQty(gift.id, qty - 1)}
                    aria-label={`Decrease quantity of ${gift.name}`}
                    className="h-7 w-7 rounded-full border border-stone-300 focus-visible:outline-2 focus-visible:outline-amber-700"
                  >
                    −
                  </button>
                  <span aria-label="Qty" className="w-6 text-center">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setGiftQty(gift.id, qty + 1)}
                    aria-label={`Increase quantity of ${gift.name}`}
                    className="h-7 w-7 rounded-full border border-stone-300 focus-visible:outline-2 focus-visible:outline-amber-700"
                  >
                    +
                  </button>
                </span>
                <span className="w-16 text-right">{formatMoney(gift.price * qty)}</span>
                <button
                  type="button"
                  onClick={() => setGiftQty(gift.id, 0)}
                  className="text-xs font-semibold text-red-700 underline focus-visible:outline-2 focus-visible:outline-amber-700"
                >
                  Remove<span className="sr-only"> {gift.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd data-testid="subtotal">{formatMoney(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd data-testid="shipping">{shipping === 0 ? "Free" : formatMoney(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-1 font-semibold">
              <dt>Total</dt>
              <dd data-testid="total">{formatMoney(subtotal + shipping)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-stone-600">{SHIP_BY_SENTENCE}</p>
        </section>
      )}

      {cart.reservations.length > 0 && (
        <section aria-labelledby="cart-res-h">
          <h3 id="cart-res-h" className="flex flex-wrap items-center gap-2 text-sm font-semibold uppercase tracking-wider text-stone-600">
            Spring 2027
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs normal-case tracking-normal text-emerald-900">
              Fort Wayne pickup only
            </span>
          </h3>
          <ul className="mt-2 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {cart.reservations.map((r) => {
              const plant = PLANTS.find((p) => p.id === r.plantId);
              if (!plant) return null;
              return (
                <li key={r.key} className="flex flex-wrap items-center gap-3 p-3 text-sm" data-testid={`res-line-${r.plantId}`}>
                  <span className="min-w-0 flex-1">
                    <span className="font-medium">{plant.name}</span>
                    {r.species && <span className="block text-stone-600">{r.species}</span>}
                  </span>
                  <span>Qty {r.qty}</span>
                  <span className="w-16 text-right">{formatPrice(plant.price * r.qty)}</span>
                  <button
                    type="button"
                    onClick={() => removeReservation(r.key)}
                    className="text-xs font-semibold text-red-700 underline focus-visible:outline-2 focus-visible:outline-amber-700"
                  >
                    Remove<span className="sr-only"> {plant.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs text-stone-600">
            $0 deposit today. Payment link sent in April 2027.
          </p>
        </section>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        {lines.length > 0 && (
          <button type="button" onClick={onContinue} className={primaryBtn}>
            Continue to demo checkout
          </button>
        )}
        <button type="button" onClick={onKeepShopping} className={secondaryBtn}>
          Keep shopping
        </button>
      </div>
    </div>
  );
}

function Field({ id, label, ...rest }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input id={id} className={inputClass} {...rest} />
    </div>
  );
}

function ShippingStep({ onContinue }: { onContinue: () => void }) {
  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onContinue();
      }}
    >
      <p className="text-sm font-medium text-amber-900">Demo only. Nothing ships.</p>
      <Field id="ship-name" label="Full name" required autoComplete="name" />
      <Field id="ship-email" label="Email" type="email" required autoComplete="email" />
      <Field id="ship-street" label="Street address" required autoComplete="address-line1" />
      <Field id="ship-apt" label="Apartment, suite (optional)" autoComplete="address-line2" />
      <Field id="ship-city" label="City" required autoComplete="address-level2" />
      <div className="grid grid-cols-2 gap-3">
        <Field id="ship-state" label="State" required autoComplete="address-level1" />
        <Field id="ship-zip" label="ZIP code" required inputMode="numeric" autoComplete="postal-code" />
      </div>
      <button type="submit" className={`w-full ${primaryBtn}`}>
        Continue to payment
      </button>
    </form>
  );
}

function PaymentStep({ onPlaced }: { onPlaced: (r: Receipt) => void }) {
  const { lines, subtotal, shipping } = useGiftTotals();
  const [expiry, setExpiry] = useState(DEMO_EXPIRY);
  const [cvc, setCvc] = useState(DEMO_CVC);
  const [errors, setErrors] = useState<string[]>([]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const card = String(new FormData(e.currentTarget).get("card") ?? "");
    const next: string[] = [];
    if (card !== DEMO_CARD) next.push("Use the demo card ending in 4242.");
    if (!expiryOk(expiry)) next.push("Check the expiration date.");
    if (!/^\d{3,4}$/.test(cvc.trim())) next.push("Check the security code.");
    setErrors(next);
    if (next.length) return;
    onPlaced({
      ref: makeDemoRef(),
      lines: lines.map((l) => ({ name: l.gift.name, qty: l.qty, price: l.gift.price })),
      subtotal,
      shipping,
    });
    clearGifts();
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
      <p id="card-help" className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
        Use the demo card ending in 4242 (•••• 4242). Do not enter a real card.
        This form does not charge anything.
      </p>
      <Field
        id="pay-card"
        name="card"
        label="Card number"
        defaultValue={DEMO_CARD}
        readOnly
        aria-describedby="card-help"
        autoComplete="off"
      />
      <div className="grid grid-cols-2 gap-3">
        <Field
          id="pay-exp"
          label="Expiration (MM/YY)"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          autoComplete="off"
          inputMode="numeric"
        />
        <Field
          id="pay-cvc"
          label="Security code"
          value={cvc}
          onChange={(e) => setCvc(e.target.value)}
          autoComplete="off"
          inputMode="numeric"
        />
      </div>
      <Field id="pay-name" label="Name on card" autoComplete="off" />
      {errors.length > 0 && (
        <ul role="alert" className="space-y-1 text-sm font-medium text-red-700">
          {errors.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
      <dl className="space-y-1 rounded-xl border border-stone-200 bg-white p-3 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{formatMoney(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd>{shipping === 0 ? "Free" : formatMoney(shipping)}</dd>
        </div>
        <div className="flex justify-between font-semibold">
          <dt>Total</dt>
          <dd>{formatMoney(subtotal + shipping)}</dd>
        </div>
      </dl>
      <button type="submit" className={`w-full ${primaryBtn}`} disabled={lines.length === 0}>
        Place demo order
      </button>
    </form>
  );
}

function ConfirmStep({ receipt, onWaitlist, onShop }: { receipt: Receipt; onWaitlist: () => void; onShop: () => void }) {
  return (
    <div className="mt-4 space-y-4" role="status">
      <p className="text-stone-800">
        This was a demo. No card was charged, no order was placed, and nothing
        will ship.
      </p>
      <p className="text-sm">
        Demo reference number:{" "}
        <span className="font-mono font-semibold" data-testid="demo-ref">
          {receipt.ref}
        </span>
      </p>
      <ul className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white text-sm">
        {receipt.lines.map((l) => (
          <li key={l.name} className="flex justify-between gap-3 p-3">
            <span>
              {l.name} × {l.qty}
            </span>
            <span>{formatMoney(l.price * l.qty)}</span>
          </li>
        ))}
        <li className="flex justify-between p-3">
          <span>Subtotal</span>
          <span>{formatMoney(receipt.subtotal)}</span>
        </li>
        <li className="flex justify-between p-3">
          <span>Shipping</span>
          <span>{receipt.shipping === 0 ? "Free" : formatMoney(receipt.shipping)}</span>
        </li>
        <li className="flex justify-between p-3 font-semibold">
          <span>Total</span>
          <span>{formatMoney(receipt.subtotal + receipt.shipping)}</span>
        </li>
        <li className="p-3 text-stone-700">Card: {DEMO_CARD} (demo)</li>
      </ul>
      <p className="text-sm text-stone-700">
        Join the waitlist to be notified the moment live Holiday Gift shipping
        opens.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onWaitlist} className={primaryBtn}>
          Join the waitlist
        </button>
        <button type="button" onClick={onShop} className={secondaryBtn}>
          Back to the shop
        </button>
      </div>
    </div>
  );
}
