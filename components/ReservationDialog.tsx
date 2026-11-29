"use client";

import { useRef, useState } from "react";
import { addReservation } from "@/lib/cart-store";
import { formatPrice, PLANTS, SPECIES } from "@/lib/catalog";
import { postSignup } from "@/lib/signup-webhook";
import { Modal } from "./Modal";
import { useStoreUI } from "./StoreUI";

const inputClass =
  "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-800";

export function ReservationDialog() {
  const { reservation, closeReservation } = useStoreUI();
  return (
    <Modal
      id="reserve-dialog"
      open={reservation !== null}
      onClose={closeReservation}
      labelledBy="reserve-title"
    >
      {reservation && (
        <ReservationForm
          key={`${reservation.plantId}:${reservation.species ?? ""}`}
          plantId={reservation.plantId}
          initialSpecies={reservation.species}
          onClose={closeReservation}
        />
      )}
    </Modal>
  );
}

function ReservationForm({
  plantId,
  initialSpecies,
  onClose,
}: {
  plantId: string;
  initialSpecies?: string;
  onClose: () => void;
}) {
  const plant = PLANTS.find((p) => p.id === plantId);
  const [species, setSpecies] = useState(initialSpecies ?? SPECIES[0]);
  const [qty, setQty] = useState(1);
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const inflight = useRef(false);

  if (!plant) return null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!plant || inflight.current) return;
    const data = new FormData(e.currentTarget);
    if (String(data.get("honeypot") ?? "") !== "") {
      setStatus("done");
      return;
    }
    const quantity = Math.max(1, qty);
    inflight.current = true;
    setStatus("saving");
    const saved = await postSignup({
      formType: "spring_reservation",
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      zipCode: "",
      reservedItem: plant.name,
      species: plant.hasSpecies ? species : plant.description,
      quantity,
      estimatedTotal: plant.price * quantity,
      messagenotes: "",
      sourceUrl: window.location.href,
    });
    inflight.current = false;
    if (!saved) {
      setStatus("error");
      return;
    }
    addReservation(plant.id, quantity, plant.hasSpecies ? species : undefined);
    setStatus("done");
  }

  return (
    <div className="p-6">
      <div className="flex items-start justify-between gap-4">
        <h2 id="reserve-title" className="text-2xl font-bold">
          Reserve for Spring 2027
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full px-3 py-1 text-sm font-semibold text-stone-700 hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-amber-700"
        >
          Close<span className="sr-only"> reservation form</span>
        </button>
      </div>
      <p className="mt-2 text-sm text-stone-700">
        <span className="font-semibold">{plant.name}</span> ·{" "}
        {formatPrice(plant.price)} ·{" "}
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-900">
          Fort Wayne pickup only
        </span>
      </p>

      {status === "done" ? (
        <div role="status" className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <p className="font-semibold">
            Reserved. We&apos;ll email your payment link in April 2027, and your
            pickup address and QR confirmation when plants are ready.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-4 rounded-full bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} aria-busy={status === "saving"} className="mt-6 space-y-4">
          <div className="sr-only">
            <label htmlFor="res-honeypot">honeypot</label>
            <input
              id="res-honeypot"
              name="honeypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          {plant.hasSpecies && (
            <div>
              <label htmlFor="res-species" className="block text-sm font-medium">
                Plant choice
              </label>
              <select
                id="res-species"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className={inputClass}
              >
                {SPECIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="res-qty" className="block text-sm font-medium">
              Quantity
            </label>
            <input
              id="res-qty"
              type="number"
              min={1}
              max={99}
              required
              value={qty}
              onChange={(e) => setQty(Number(e.target.value) || 1)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="res-name" className="block text-sm font-medium">
              First and last name
            </label>
            <input id="res-name" name="name" required autoComplete="name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="res-email" className="block text-sm font-medium">
              Email
            </label>
            <input id="res-email" name="email" type="email" required autoComplete="email" className={inputClass} />
          </div>
          <div>
            <label htmlFor="res-phone" className="block text-sm font-medium">
              Phone (optional)
            </label>
            <input id="res-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
          </div>
          <p className="text-sm text-stone-700">
            $0 deposit today. We email a payment link in April 2027. Change or
            cancel any time before pickup at no cost.
          </p>
          {status === "error" && (
            <p role="alert" className="text-sm font-medium text-red-700">
              We couldn&apos;t save your reservation. Please try again, or send a
              note through the Waitlist &amp; Questions form.
            </p>
          )}
          <button
            type="submit"
            disabled={status === "saving"}
            className="w-full rounded-full bg-emerald-800 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "saving" ? "Saving..." : "Reserve with $0 down"}
          </button>
        </form>
      )}
    </div>
  );
}
