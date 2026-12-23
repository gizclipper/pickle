// Wording and prices from the owners' reference page, sofa-cleaning.html (Dec 2026).
import type { ResidentialConfig } from "../types";
import { foamCards, foamMethod, upholsteryArrival, upholsteryGeneric, upholsteryNotIncludedTail, upholsteryPrepTail, upholsterySiblings, upholsteryStrip } from "./shared";

const config: ResidentialConfig = {
  key: "sofa-cleaning",
  meta: {
    title: "Sofa Cleaning Singapore from $49 | Octo Jet",
    description: "Sofa cleaning at home in Singapore from $49. A deep foam extraction clean for fabric chairs, armchairs, 1 to 5-seaters and L-shapes. GST included.",
  },
  hero: { eyebrow: "Sofa cleaning", headline: "Sofa cleaning at home,", emphasis: "a deep foam extraction clean.", fromLabel: "cleaned at your home, GST included" },
  strip: upholsteryStrip(),
  pricing: { component: "ItemSizeCards", title: "Sofa cleaning prices", lead: "For fabric sofas and chairs, cleaned where they stand. GST included, paid before the clean.", method: foamMethod },
  sections: [
    {
      kind: "whyClean",
      title: "Your sofa looks clean. It isn't.",
      lead: "Every day it soaks up sweat, skin oil, crumbs and spills, and dust mites settle deep in the fabric. Singapore's humidity helps them, and mould, to thrive.",
      chips: ["Dust mites", "Sweat and skin oil", "Food crumbs", "Pet hair", "Spills and stains", "Musty smells"],
      cards: foamCards,
    },
    {
      kind: "process",
      items: [
        { title: "Dry vacuuming", text: "Lifts dust, crumbs and hair from the seams, cushions and corners." },
        { title: "Foam shampoo", text: "Worked into the fabric, with extra on stains and spills." },
        { title: "Wet vacuuming", text: "Sucks the shampoo back out, with the dirt in it." },
        { title: "Drying", text: "Leave it under a fan or aircon for 6 to 8 hours before sitting on it." },
      ],
    },
    upholsterySiblings,
    {
      kind: "notIncluded",
      items: [
        { text: "Leather, suede or velvet", note: "these need a specialist" },
        { text: "Fabrics labelled dry clean only" },
        ...upholsteryNotIncludedTail,
      ],
    },
    {
      kind: "prep",
      items: [
        "Take off throws and loose items",
        "Clear a little space around the sofa",
        "A power socket within a few metres",
        "Point out stains, and tell us what caused them",
        "Need it tonight? Book a morning slot",
        ...upholsteryPrepTail,
      ],
    },
  ],
  arrival: upholsteryArrival,
  promise: ["pricing", "machines", "cancellation", "insured"],
  stickyLine: "Cleaned at your home",
  waGeneric: upholsteryGeneric("sofa cleaning", "1 3-seater sofa, 2 dining chairs"),
  final: { title: "Book your sofa clean", text: "Tell us how many seats, your postal code and date on WhatsApp. A photo helps. We confirm a slot." },
};

export default config;
