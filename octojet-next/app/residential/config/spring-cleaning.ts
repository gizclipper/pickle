import type { ResidentialConfig } from "../types";
import { deepArrival, deepGeneric, deepIncluded, deepNotIncluded, deepSiblings, deepStrip } from "./shared";

const config: ResidentialConfig = {
  key: "spring-cleaning",
  meta: {
    title: "Spring Cleaning Singapore from $300 | Octo Jet",
    description: "Spring cleaning in Singapore from $300. A team of 3 deep cleans your whole home with all equipment and chemicals. Fridge and hood insides and GST included.",
  },
  hero: { eyebrow: "Spring cleaning", headline: "A team spring cleans", emphasis: "your whole home in one visit.", fromLabel: "all equipment and chemicals included" },
  strip: deepStrip(),
  pricing: {
    component: "HomeSizeTable",
    title: "Spring cleaning prices",
    lead: "One price by the size of your lived-in home, with the team and time it takes. GST included.",
  },
  sections: [
    deepSiblings,
    deepIncluded("Lived-in home: we clean inside the cabinets and wardrobes you empty, and work around everything else."),
    deepNotIncluded([
      { text: "Washing dishes or tidying belongings" },
      { text: "Wiping individual ornaments or collectibles" },
      { text: "Throwing out furniture or bulky items" },
    ]),
    {
      kind: "prep",
      lead: "We bring the equipment and chemicals. A few things on your side help the team get it all done.",
      items: [
        "Clear small items off surfaces so we can wipe underneath",
        "Empty the cabinets you want cleaned inside",
        "Put valuables and fragile items away",
        "Empty the fridge so we can clean inside it",
        "Settle pets in one room, or take them out for the day",
        "Book the lift, or get management's approval at a condo",
        "Tell us where the team can park",
        "Tell us your priorities, and point out delicate surfaces or existing damage",
        "Someone to let us in, and to walk through at the end",
      ],
    },
  ],
  arrival: deepArrival,
  promise: ["pricing", "supplies", "cancellation", "insured"],
  stickyLine: "One team, one visit",
  waGeneric: deepGeneric("a spring clean"),
  final: { title: "Book your spring clean", text: "Tell us your home size, postal code and date on WhatsApp. We confirm a slot and the team." },
};

export default config;
