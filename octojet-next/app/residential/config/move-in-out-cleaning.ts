import type { ResidentialConfig } from "../types";
import { deepArrival, deepGeneric, deepIncluded, deepNotIncluded, deepSiblings, deepStrip } from "./shared";

const config: ResidentialConfig = {
  key: "move-in-out-cleaning",
  meta: {
    title: "Move In / Out Cleaning Singapore from $300 | Octo Jet",
    description: "Move-in and move-out cleaning in Singapore from $300. A team of 3 cleans every cabinet, window and floor, with all equipment. GST included. WhatsApp to book.",
  },
  hero: { eyebrow: "Move in / out cleaning", headline: "Move in or move out", emphasis: "with a clean, empty home.", fromLabel: "all equipment and chemicals included" },
  strip: deepStrip(),
  pricing: {
    component: "HomeSizeTable",
    title: "Move in / out cleaning prices",
    lead: "One price by home size, whether the home is empty or a few things are still there. GST included.",
  },
  sections: [
    deepSiblings,
    deepIncluded("Empty home: with nothing in the way, we reach every cabinet, wardrobe and drawer."),
    deepNotIncluded([{ text: "Throwing out things left behind" }, { text: "Repairs or wall touch-ups" }]),
    {
      kind: "prep",
      lead: "We bring the equipment and chemicals. A few things on your side help the team get it all done.",
      items: [
        "Water and power switched on",
        "Boxes and furniture out, or moved to one side",
        "Empty the fridge so we can clean inside it",
        "Keys or access card for the main door, gate and any locked rooms",
        "Book the lift, or get management's approval at a condo",
        "Tell us where the team can park",
        "Tell us your priorities, and point out delicate surfaces or existing damage",
        "You, your agent or the landlord for a walk-through at the end",
      ],
    },
  ],
  arrival: deepArrival,
  promise: ["pricing", "supplies", "cancellation", "insured"],
  stickyLine: "One team, one visit",
  waGeneric: deepGeneric("a move in / out clean", true),
  final: { title: "Book your move in / out clean", text: "Tell us your home size, postal code and date on WhatsApp. We confirm a slot and the team." },
};

export default config;
