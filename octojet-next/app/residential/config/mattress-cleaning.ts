import type { ResidentialConfig } from "../types";
import { foamCards, foamMethod, upholsteryArrival, upholsteryGeneric, upholsteryNotIncludedTail, upholsteryPrepTail, upholsterySiblings, upholsteryStrip } from "./shared";

const config: ResidentialConfig = {
  key: "mattress-cleaning",
  meta: {
    title: "Mattress Cleaning Singapore from $49 | Octo Jet",
    description: "Mattress cleaning at home in Singapore from $49. A deep foam extraction clean for every size, from baby cot to super king. GST included. Book on WhatsApp.",
  },
  hero: { eyebrow: "Mattress cleaning", headline: "Mattress cleaning at home,", emphasis: "a deep foam extraction clean.", fromLabel: "cleaned at your home, GST included" },
  strip: upholsteryStrip(),
  pricing: { component: "ItemSizeCards", title: "Mattress cleaning prices", lead: "Priced by size, per mattress. GST included.", method: foamMethod },
  sections: [
    {
      kind: "whyClean",
      title: "Your mattress looks clean. It isn't.",
      lead: "Every night it soaks up sweat and dead skin, and dust mites feed on it. Singapore's humidity keeps the fabric damp enough for them, and for mould, to thrive.",
      chips: ["Dust mites", "Dead skin", "Sweat and body oil", "Allergens", "Old stains", "Musty smells"],
      cards: foamCards,
    },
    {
      kind: "process",
      items: [
        { title: "Dry vacuuming", text: "Lifts dust, dead skin and debris from the surface, seams and corners." },
        { title: "Foam shampoo", text: "Worked into the fabric, with extra on stains and spills." },
        { title: "Wet vacuuming", text: "Sucks the shampoo back out, with the dirt in it." },
        { title: "Drying", text: "Leave it under a fan or aircon for 6 to 8 hours before making the bed." },
      ],
    },
    upholsterySiblings,
    {
      kind: "notIncluded",
      items: [
        { text: "Vinyl, plastic-covered or water beds", note: "we clean fabric and quilted-top mattresses" },
        { text: "Bedbug treatment", note: "needs pest control" },
        { text: "Leather or suede headboards and bed frames" },
        { text: "Fabrics labelled dry clean only" },
        ...upholsteryNotIncludedTail,
      ],
    },
    {
      kind: "prep",
      items: [
        "Strip the bedding, mattress protector and pillows",
        "Clear a little space around the bed",
        "A power socket within a few metres",
        "Point out stains, and tell us what caused them",
        "Need the bed tonight? Book a morning slot",
        ...upholsteryPrepTail,
      ],
    },
  ],
  arrival: upholsteryArrival,
  promise: ["pricing", "machines", "cancellation", "insured"],
  stickyLine: "per mattress, at your home",
  waGeneric: upholsteryGeneric("mattress cleaning", "1 queen, 1 single"),
  final: { title: "Book your mattress clean", text: "Tell us the sizes, your postal code and date on WhatsApp. We confirm a slot." },
};

export default config;
