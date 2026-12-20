// Policies for every residential page, defined once (D6, D16). The FAQ blocks, the promise
// cards and the FAQPage JSON-LD all read from here, so a change is made in one place.

import type { FaqBlock, ResidentialKey } from "../data";
import type { IconKey } from "../sections";
import type { PromiseKey } from "./types";

export const minimum = {
  cents: 7900,
  dollars: 79,
  /** Items on these pages count towards the minimum, and mix freely. */
  appliesTo: ["mattress-cleaning", "sofa-cleaning", "carpet-cleaning", "curtain-blind-cleaning"] as ResidentialKey[],
  note: "$79 minimum per visit. Sofas, mattresses, carpets, curtains and blinds all count towards it.",
  waived: "No minimum when added to a spring, move in / out or post renovation clean.",
};

export const noSurcharge = "No platform, transport, weekend, public holiday or festive surcharge. All prices include GST.";

export const payment = {
  standard: "You pay by PayNow before the clean, once we confirm your date and slot.",
  housekeepingPlans: "Weekly and fortnightly plans are collected monthly, in advance.",
};

/** A table: a header row, then rows of cells. */
export type PolicyTable = { caption: string; head: string[]; rows: string[][]; after?: string };

export const cancellationStandard: PolicyTable = {
  caption: "Cancelling or rescheduling",
  head: ["When", "Reschedule", "Cancel"],
  rows: [
    ["48 hours or more before", "Free", "Full refund"],
    ["Under 48 hours before", "50% fee", "50% kept"],
    ["No-show, or we can't get in", "–", "100% kept"],
  ],
};

export const cancellationHousekeeping: PolicyTable = {
  caption: "Cancelling or rescheduling housekeeping",
  head: ["When", "Reschedule", "Cancel"],
  rows: [
    ["48 hours or more before", "Free", "Full refund"],
    ["24 to 48 hours before", "Free, once", "$20 kept"],
    ["Under 24 hours before", "Not possible", "50% kept"],
    ["No-show, or we can't get in", "–", "100% kept"],
    ["Same-day or next-day booking", "Not possible", "No cancellation or refund"],
  ],
};

export const damageClaims = {
  lead: "Tell us on WhatsApp within 24 hours, with photos. Once we've checked it was caused during the clean, you choose:",
  options: [
    { title: "We fix it", text: "We arrange the repair ourselves." },
    { title: "You fix it", text: "Send us the repair quote first. Once we approve it, we pay the approved amount." },
    { title: "Can't be repaired", text: "Send the receipt or proof of what it cost, and we settle it from there." },
  ],
};

export const springVsRegular: PolicyTable = {
  caption: "Regular cleaning and spring cleaning compared",
  head: ["", "Regular cleaning", "Spring cleaning"],
  rows: [
    ["Ceiling fans, lights, aircon outsides", "–", "Yes"],
    ["Cabinet and wardrobe insides", "–", "Yes, if empty"],
    ["Fridge, stove and cooker hood insides", "–", "Yes"],
    ["Window tracks and grilles", "–", "Yes"],
    ["Descaling tiles, taps and toilet", "–", "Yes"],
    ["Equipment and chemicals", "Yours", "We bring them"],
  ],
};

/** A block as plain sentences, for the FAQPage JSON-LD (never squashed table cells). */
export function blockText(block: FaqBlock): string {
  switch (block) {
    case "cancellation_standard":
      return [
        "48 hours or more before: free to reschedule, full refund.",
        "Under 48 hours before: a 50% fee to reschedule, 50% kept if you cancel.",
        "No-show, or we can't get in: 100% kept.",
      ].join(" ");
    case "cancellation_housekeeping":
      return [
        "48 hours or more before: free to reschedule, full refund.",
        "24 to 48 hours before: free to reschedule once, $20 kept if you cancel.",
        "Under 24 hours before: rescheduling isn't possible, 50% kept if you cancel.",
        "No-show, or we can't get in: 100% kept.",
        "Same-day or next-day bookings can't be rescheduled, cancelled or refunded.",
      ].join(" ");
    case "damage_claims":
      return damageClaims.options.map((o) => `${o.title}: ${o.text}`).join(" ");
    case "spring_vs_regular":
      return "Spring cleaning also covers ceiling fans, lights and aircon outsides, cabinet and wardrobe insides (if empty), fridge, stove and cooker hood insides, window tracks and grilles, and descaling tiles, taps and toilet. Regular cleaning uses your equipment; for a spring clean we bring it.";
  }
}

/** The promise cards. Housekeeping uses pricing, reschedule and damage. */
export const promises: Record<PromiseKey, { icon: IconKey; title: string; text: string; link?: { label: string; href: string } }> = {
  pricing: { icon: "tag", title: "Transparent pricing", text: "GST included. No platform, weekend or festive fees." },
  supplies: { icon: "wrench", title: "Supplies provided", text: "We bring all the equipment and chemicals." },
  machines: { icon: "wrench", title: "Supplies provided", text: "We bring the machines and cleaning products." },
  cancellation: { icon: "calendar", title: "Clear cancellation terms", text: "Free up to 48 hours before.", link: { label: "Full terms", href: "#faq-cancel" } },
  reschedule: {
    icon: "calendar", title: "Free to reschedule",
    text: "Free to reschedule up to 48 h, once between 24 and 48 h.", link: { label: "Full terms", href: "#faq-cancel" },
  },
  damage: { icon: "shield", title: "Damage covered", text: "We repair it or cover the cost.", link: { label: "How claims work", href: "#faq-damage" } },
};
