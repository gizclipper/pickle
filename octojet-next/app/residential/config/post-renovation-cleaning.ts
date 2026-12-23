import type { ResidentialConfig } from "../types";
import { deepArrival, deepGeneric, deepIncluded, deepNotIncluded, deepSiblings, deepStrip } from "./shared";

const config: ResidentialConfig = {
  key: "post-renovation-cleaning",
  meta: {
    title: "Post Renovation Cleaning Singapore from $300 | Octo Jet",
    description: "Post-renovation cleaning in Singapore from $300. A team of 3 removes fine renovation dust from every surface, cabinet and track. Equipment and GST included.",
  },
  hero: { eyebrow: "Post renovation cleaning", headline: "Renovation done?", emphasis: "We clear the dust.", fromLabel: "all equipment and chemicals included" },
  strip: deepStrip(),
  pricing: {
    component: "HomeSizeTable",
    title: "Post renovation cleaning prices",
    lead: "One price by home size, once your contractor has cleared the debris. GST included.",
  },
  sections: [
    deepSiblings,
    deepIncluded("After renovation: we go over every surface, ledge and track to lift the fine dust, inside new carpentry too."),
    deepNotIncluded([
      { text: "Removing renovation debris", note: "your contractor clears it before we come" },
      { text: "Formaldehyde treatment" },
      { text: "Repairs or touch-ups" },
    ]),
    {
      kind: "prep",
      lead: "We bring the equipment and chemicals. A few things on your side help the team get it all done.",
      items: [
        "Contractor finished, with all debris and leftover material cleared",
        "Water and power switched on",
        "A few photos on WhatsApp first if it's very dusty",
        "Empty the fridge, if you have one",
        "Keys or access card for the main door, gate and any locked rooms",
        "Book the lift, or get management's approval at a condo",
        "Tell us where the team can park",
        "Tell us your priorities, and point out delicate surfaces or existing damage",
      ],
    },
  ],
  arrival: deepArrival,
  promise: ["pricing", "supplies", "cancellation", "insured"],
  stickyLine: "One team, one visit",
  waGeneric: deepGeneric("a post renovation clean"),
  final: { title: "Book your post renovation clean", text: "Send your home size, postal code and date on WhatsApp, with a few photos if it's very dusty." },
};

export default config;
