import type { ResidentialConfig } from "../types";
import { foamCards, foamMethod, upholsteryArrival, upholsteryGeneric, upholsteryNotIncludedTail, upholsteryPrepTail, upholsterySiblings, upholsteryStrip } from "./shared";

const config: ResidentialConfig = {
  key: "carpet-cleaning",
  meta: {
    title: "Carpet & Rug Cleaning Singapore from $69 | Octo Jet",
    description: "Carpet and rug cleaning at your home in Singapore from $69. A deep foam extraction clean: loose rugs by size, wall-to-wall by quote. GST included.",
  },
  hero: { eyebrow: "Carpet and rug cleaning", headline: "Carpet and rug cleaning,", emphasis: "a deep foam extraction clean.", fromLabel: "cleaned at your home, GST included" },
  strip: upholsteryStrip(),
  pricing: {
    component: "ItemSizeCards",
    title: "Carpet cleaning prices",
    lead: "Loose carpets and rugs are priced by size. Wall-to-wall carpet is priced by room size, from a photo. GST included.",
    method: foamMethod,
  },
  sections: [
    {
      kind: "whyClean",
      title: "Your carpet looks clean. It isn't.",
      lead: "Every step grinds in dust, sand and crumbs, and dust mites live deep in the pile. Singapore's humidity helps them, and mould, to thrive.",
      chips: ["Dust mites", "Sand and grit", "Food crumbs", "Pet hair", "Spills and stains", "Musty smells"],
      cards: foamCards,
    },
    {
      kind: "process",
      items: [
        { title: "Dry vacuuming", text: "Lifts dust, sand, hair and grit from deep in the pile." },
        { title: "Foam shampoo", text: "Worked into the fibres, with extra on stains and spills." },
        { title: "Wet vacuuming", text: "Sucks the shampoo back out, with the dirt in it." },
        { title: "Drying", text: "Leave it flat under a fan or aircon for 6 to 8 hours before walking on it." },
      ],
    },
    upholsterySiblings,
    {
      kind: "notIncluded",
      items: [
        { text: "Silk, viscose or dry-clean-only rugs", note: "these need a specialist" },
        ...upholsteryNotIncludedTail,
      ],
    },
    {
      kind: "prep",
      items: [
        "Measure the carpet: length × width, in cm",
        "Move small furniture off it; tell us about anything heavy",
        "A power socket within a few metres",
        "Point out stains, and tell us what caused them",
        "Somewhere it can lie flat to dry for 6 to 8 hours",
        ...upholsteryPrepTail,
      ],
    },
  ],
  arrival: upholsteryArrival,
  promise: ["pricing", "machines", "cancellation", "damage"],
  stickyLine: "per carpet, at your home",
  waGeneric: upholsteryGeneric("carpet cleaning", "1 rug, 200 × 200 cm"),
  final: { title: "Book your carpet clean", text: "Tell us the size (length × width), your postal code and date on WhatsApp. We confirm a slot." },
};

export default config;
