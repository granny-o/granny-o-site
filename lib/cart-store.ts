// Client-only demo cart. Persists product choices (no personal or payment
// data) to localStorage. Nothing is ever sent over the network.

import { useSyncExternalStore } from "react";

export type ReservationLine = {
  key: string;
  plantId: string;
  species?: string;
  qty: number;
};

export type CartState = {
  gifts: Record<string, number>;
  reservations: ReservationLine[];
};

const STORAGE_KEY = "granny-o-demo-cart-v1";
const EMPTY: CartState = { gifts: {}, reservations: [] };

let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<CartState>;
    state = {
      gifts:
        parsed.gifts && typeof parsed.gifts === "object" ? parsed.gifts : {},
      reservations: Array.isArray(parsed.reservations)
        ? parsed.reservations
        : [],
    };
  } catch {
    state = EMPTY;
  }
}

function persist(): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function setState(next: CartState): boolean {
  state = next;
  const ok = persist();
  listeners.forEach((l) => l());
  return ok;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return EMPTY;
}

export function useCart(): CartState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function addGift(id: string, qty = 1) {
  load();
  const current = state.gifts[id] ?? 0;
  setState({ ...state, gifts: { ...state.gifts, [id]: current + qty } });
}

export function setGiftQty(id: string, qty: number) {
  load();
  const gifts = { ...state.gifts };
  if (qty <= 0) delete gifts[id];
  else gifts[id] = qty;
  setState({ ...state, gifts });
}

export function clearGifts() {
  load();
  setState({ ...state, gifts: {} });
}

export function addReservation(
  plantId: string,
  qty: number,
  species?: string,
): boolean {
  load();
  const key = `${plantId}:${species ?? ""}`;
  const existing = state.reservations.find((r) => r.key === key);
  const reservations = existing
    ? state.reservations.map((r) =>
        r.key === key ? { ...r, qty: r.qty + qty } : r,
      )
    : [...state.reservations, { key, plantId, species, qty }];
  return setState({ ...state, reservations });
}

export function removeReservation(key: string) {
  load();
  setState({
    ...state,
    reservations: state.reservations.filter((r) => r.key !== key),
  });
}
