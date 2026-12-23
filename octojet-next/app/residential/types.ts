// The shape of a residential service page's config (app/residential/config/<key>.ts).
// Configs hold copy only: prices come from Supabase (app/data.ts), policies from policies.ts.

import type { IconKey } from "../sections";
import type { ResidentialKey } from "../data";

export type Item = { title: string; text: string };
export type IconItem = Item & { icon: IconKey };

/** Which pricing component renders the prices section. */
export type PricingComponent = "HomeSizeTable" | "ItemSizeCards" | "PerPiece" | "HourlyPlans";

export type PromiseKey = "pricing" | "supplies" | "machines" | "cancellation" | "cancellationHousekeeping" | "insured";

/** The page's sections between the prices and the booking steps, in order. */
export type Section =
  | { kind: "siblings"; eyebrow: string; title: string; lead?: string; items: { key: ResidentialKey; icon: IconKey; text: string }[] }
  | {
      kind: "included"; eyebrow: string; title: string; lead?: string;
      /** strip: a full-width row under the others, its items side by side. note: a tinted card with no ticks. */
      rooms: { title: string; items: string[]; strip?: boolean; note?: boolean }[];
      extras?: string[];
      /** Phones: rows that open on tap, the first one open (instead of stacked cards). */
      accordion?: boolean;
      /** Hidden until the owners approve it (owner-approvals.ts). */
      hidden?: boolean;
    }
  | { kind: "notIncluded"; items: { text: string; note?: string }[]; link?: { label: string; href: string } }
  | { kind: "prep"; lead?: string; items: string[] }
  | { kind: "prepKit"; lead: string; items: Item[] }
  | { kind: "whyClean"; title: string; lead: string; chips: string[]; cards: Item[] }
  | { kind: "process"; items: Item[] };

export type ResidentialConfig = {
  key: ResidentialKey;
  /** From the drafts' <title> and meta description. */
  meta: { title: string; description: string };
  hero: { eyebrow: string; headline: string; emphasis: string; fromLabel: string };
  /** Three points under the hero. */
  strip: IconItem[];
  pricing: {
    component: PricingComponent;
    title: string;
    lead: string;
    /** The banner above the price cards (upholstery: "Every clean is a deep foam extraction clean"). */
    method?: Item;
    notes?: string[];
  };
  sections: Section[];
  /** Step 3 of "How booking works" (steps 1, 2 and 4 are shared, see sections.tsx). */
  arrival: Item;
  promise: PromiseKey[];
  /** Short line in the sticky mobile bar, after the price. */
  stickyLine: string;
  /** The general WhatsApp message: header, hero, final call to action, sticky bar. */
  waGeneric: string[];
  final: Item;
};
