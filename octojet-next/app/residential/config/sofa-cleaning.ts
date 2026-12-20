// New page with no draft: built on the mattress page (requirements 6.7). Copy for owner review.
import type { ResidentialConfig } from "../types";
import { foamCards, foamMethod, upholsteryArrival, upholsteryGeneric, upholsteryNotIncludedTail, upholsteryPrepTail, upholsterySiblings, upholsteryStrip } from "./shared";

const config: ResidentialConfig = {
  key: "sofa-cleaning",
  meta: {
    title: "Sofa Cleaning Singapore from $49 | Octo Jet",
    description: "Sofa cleaning at home in Singapore from $49. A deep foam extraction clean for loveseats to extra-large sofas, priced by length. GST included. Book on WhatsApp.",
  },
  hero: { eyebrow: "Sofa cleaning", headline: "Sofa cleaning at home,", emphasis: "a deep foam extraction clean.", fromLabel: "cleaned at your home, GST included" },
  strip: upholsteryStrip(),
  pricing: { component: "ItemSizeCards", title: "Sofa cleaning prices", lead: "Priced by length, per sofa. GST included.", method: foamMethod },
  sections: [
    {
      kind: "whyClean",
      title: "Your sofa looks clean. It isn't.",
      lead: "Every day it soaks up sweat, crumbs and spills, and dust mites settle deep in the cushions. Singapore's humidity helps them, and mould, to thrive.",
      chips: ["Dust mites", "Sweat and body oil", "Food crumbs", "Pet hair", "Spills and stains", "Musty smells"],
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
        { text: "Leather or suede sofas" },
        { text: "Bedbug treatment", note: "needs pest control" },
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
  promise: ["pricing", "machines", "cancellation", "damage"],
  stickyLine: "per sofa, at your home",
  waGeneric: upholsteryGeneric("sofa cleaning", "1 sofa, about 190 cm long"),
  final: { title: "Book your sofa clean", text: "Tell us the sofa's length, your postal code and date on WhatsApp. We confirm a slot." },
};

export default config;
