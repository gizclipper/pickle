import type { ResidentialConfig } from "../types";
import { upholsteryArrival, upholsteryGeneric, upholsteryNotIncludedTail, upholsteryPrepTail, upholsterySiblings, upholsteryStrip } from "./shared";

const config: ResidentialConfig = {
  key: "curtain-blind-cleaning",
  meta: {
    title: "Curtain & Blind Cleaning Singapore from $20 | Octo Jet",
    description: "Curtain and blind cleaning in Singapore, $20 a piece. We steam them on the rail, so there's no taking down or waiting. GST included. Book on WhatsApp.",
  },
  hero: { eyebrow: "Curtain and blind cleaning", headline: "Curtains and blinds", emphasis: "steamed right on the rail.", fromLabel: "cleaned at your home, GST included" },
  strip: upholsteryStrip(),
  pricing: {
    component: "PerPiece",
    title: "Curtain and blind cleaning prices",
    lead: "One price a piece, for curtains and blinds alike. GST included.",
    method: { title: "Steamed right on the rail", text: "Hot steam lifts the dust and kills germs and dust mites, with no taking down, rehanging or waiting days." },
  },
  sections: [
    {
      kind: "whyClean",
      title: "Your curtains look clean. They aren't.",
      lead: "Curtains and blinds catch the dust and cooking smoke that drift through a room, and every time you open them it goes back into the air. Singapore's humidity adds mould spots.",
      chips: ["Dust", "Dust mites", "Allergens", "Cooking smoke", "Mould spots", "Musty smells"],
      cards: [
        { title: "No taking down", text: "Steamed right on the rail, so there's no rehanging and no waiting days to get them back." },
        { title: "Dust, dust mites and germs", text: "Lifted off and killed with hot steam, top to bottom." },
        { title: "Spot treatment", text: "A cleaning solution on stains helps lighten them before steaming." },
      ],
    },
    {
      kind: "process",
      items: [
        { title: "Dust removal", text: "The steamer lifts surface dust off every panel, fold and slat." },
        { title: "Shampooing", text: "A cleaning solution goes on stains and the dirtiest spots." },
        { title: "Steam cleaning", text: "Steamed top to bottom on the rail, to lift dirt and kill germs." },
        { title: "Wipe and dry", text: "Blinds are wiped on both sides and opened to dry. Curtains are left open to air." },
      ],
    },
    upholsterySiblings,
    {
      kind: "notIncluded",
      items: [
        { text: "Dry cleaning off-site" },
        { text: "Windows and window tracks", note: "part of our deep cleans" },
        { text: "Repairs to rails, hooks or blind motors" },
        ...upholsteryNotIncludedTail,
      ],
    },
    {
      kind: "prep",
      items: [
        "Leave the curtains and blinds up, on the rail",
        "Move furniture away from the windows",
        "A power socket within a few metres",
        "Count your pieces: one panel up to 1.6 m wide is one piece",
        "Point out stains or mould spots",
        ...upholsteryPrepTail,
      ],
    },
  ],
  arrival: upholsteryArrival,
  promise: ["pricing", "machines", "cancellation", "insured"],
  stickyLine: "a piece, steamed on the rail",
  waGeneric: upholsteryGeneric("curtain and blind cleaning", "6 curtain pieces, 2 blinds"),
  final: { title: "Book your curtain and blind clean", text: "Tell us how many pieces, your postal code and date on WhatsApp, or send a photo of your windows and we'll count them." },
};

export default config;
