"use client";

import { useState } from "react";
import { formatPrice, RESERVATION_TERMS, SPECIES, type Plant } from "@/lib/catalog";
import { useStoreUI } from "./StoreUI";

export function PlantCard({ plant }: { plant: Plant }) {
  const { openReservation } = useStoreUI();
  const [species, setSpecies] = useState<string>(SPECIES[0]);
  const headingId = `plant-${plant.id}`;
  const selectId = `species-${plant.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
          Fort Wayne pickup only
        </span>
        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
          Spring 2027
        </span>
      </div>
      <h3 id={headingId} className="mt-3 text-lg font-semibold">
        {plant.name}
      </h3>
      <p className="mt-2 text-sm text-stone-600">{plant.description}</p>
      <p className="mt-2 text-sm text-stone-600">
        <span className="font-medium text-stone-800">Reservation terms:</span>{" "}
        {RESERVATION_TERMS}
      </p>
      {plant.hasSpecies && (
        <div className="mt-3">
          <label htmlFor={selectId} className="block text-sm font-medium">
            Choose your plant
          </label>
          <select
            id={selectId}
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-700"
          >
            {SPECIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="mt-auto pt-4">
        <p className="text-2xl font-bold">{formatPrice(plant.price)}</p>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-describedby={headingId}
          onClick={() =>
            openReservation(plant.id, plant.hasSpecies ? species : undefined)
          }
          className="mt-3 w-full rounded-full bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Reserve
        </button>
        <p className="mt-2 text-xs text-stone-500">
          $0 deposit today. Payment link sent in April 2027.
        </p>
      </div>
    </article>
  );
}
