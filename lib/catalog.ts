// Catalog, prices and copy from "Granny O Storefront & Landing Page Copy
// Outline" Rev 3 (2026-11-28). Do not edit wording or prices here without an
// updated outline.

export const DEMO_PREVIEW_SENTENCE =
  "Demo preview: no real card is charged; join the waitlist to be notified the moment live Holiday Gift shipping opens.";

export const SHIP_BY_SENTENCE =
  "Planned Dec 15 holiday ship-by cutoff once live checkout opens — join the waitlist for instant launch notice, or test our Simulated Demo Checkout preview today.";

export const SHIPPING_FLAT_RATE = 5.95;
export const FREE_SHIPPING_THRESHOLD = 50;

export type Gift = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  callout?: string;
  calloutNote?: string;
};

export const GIFTS: Gift[] = [
  {
    id: "notebook-set",
    name: "Pollinator Field Notebook & School Supply Set",
    description:
      "An illustrated Monarch lifecycle field notebook, a pencil set and vinyl stickers for students and young naturalists.",
    price: 14,
    category: "School supplies",
  },
  {
    id: "childrens-book",
    name: "Raising Monarchs Illustrated Children's Book",
    description:
      "A storybook and backyard caterpillar-to-butterfly observation guide for ages 4-10.",
    price: 18,
    category: "Children's books",
  },
  {
    id: "graphic-tee",
    name: "Fort Wayne Monarch Sanctuary Graphic Tee (Adult & Youth)",
    description: "A soft cotton-blend conservation tee.",
    price: 28,
    category: "Clothing",
  },
  {
    id: "gift-bundle",
    name: "Give Today, Plant in Spring Holiday Gift Bundle",
    description:
      "A Monarch tee, the illustrated children's book, and a printable Spring 2027 Fort Wayne 3-Milkweed Gift Voucher.",
    price: 55,
    category: "Gift bundles",
    callout:
      "\u201CBest for Fort Wayne & NE Indiana gift recipients — tee & book ship nationwide; 3-milkweed voucher is for May 2027 Fort Wayne porch pickup.\u201D",
    calloutNote:
      "Voucher plants are picked up in Fort Wayne, May 8 to June 6, 2027.",
  },
];

export const SPECIES = [
  "Swamp Milkweed (Asclepias incarnata)",
  "Butterfly Weed (Asclepias tuberosa)",
  "Common Milkweed (Asclepias syriaca)",
  "Purple Coneflower",
  "Lance-Leaf Coreopsis",
] as const;

export const RESERVATION_TERMS =
  "$0 deposit today; payment link in April 2027; cancel or adjust free before pickup.";

export type Plant = {
  id: string;
  name: string;
  description: string;
  price: number;
  hasSpecies?: boolean;
};

export const PLANTS: Plant[] = [
  {
    id: "single-plant",
    name: "Single Native Milkweed or Pollinator Plant",
    description:
      "Choose Swamp Milkweed (Asclepias incarnata), Butterfly Weed (Asclepias tuberosa), Common Milkweed (Asclepias syriaca), Purple Coneflower or Lance-Leaf Coreopsis. One pesticide-free plant, grown from winter-stratified seed and hardened off for Indiana spring, in a deep plug or pot, with a 4x6 care card.",
    price: 10,
    hasSpecies: true,
  },
  {
    id: "starter-pack",
    name: "Monarch Host & Nectar Starter Pack (5 Plants)",
    description:
      "3 native milkweed host plants and 2 native nectar perennials, with 4x6 instructional care cards and the 30-day healthy-plant replacement guarantee.",
    price: 35,
  },
  {
    id: "sanctuary-bundle",
    name: "Ultimate Pollinator Sanctuary Bundle (10 Plants)",
    description:
      "10 deep-rooted native milkweed and pollinator perennials, with a planting layout guide, a seasonal care checklist and the 30-day healthy-plant replacement guarantee.",
    price: 75,
  },
];

export function formatPrice(n: number): string {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

export function formatMoney(n: number): string {
  return `$${n.toFixed(2)}`;
}

export function shippingFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE;
}
