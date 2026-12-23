// Copy shared by several residential configs. Each page still has its own config file.

import { approved } from "../../owner-approvals";
import type { IconItem, Item, Section } from "../types";

/* ---------------------------------------------------------------- deep cleans: spring, move in / out, post renovation */
export const deepStrip = (): IconItem[] => [
  { icon: "wrench", title: "We bring everything", text: "Vacuums, ladder, tools and chemicals. You just let us in." },
  { icon: "tag", title: "One price by home size", text: approved.noCnySurcharge ? "GST included. No platform, weekend or CNY surcharge." : "GST included. No platform or weekend surcharge." },
  { icon: "clock", title: "Done in one visit", text: "A team of 3 to 6, finished within 6 hours." },
];

export const deepSiblings: Section = {
  kind: "siblings",
  eyebrow: "Same team, same prices",
  title: "Our full home cleans",
  items: [
    { key: "spring-cleaning", icon: "sparkles", text: "For lived-in homes. A full reset, before CNY or any time of year." },
    { key: "move-in-out-cleaning", icon: "box", text: "For empty homes. Every cabinet, ready for your things or for handover." },
    { key: "post-renovation-cleaning", icon: "hammer", text: "Renovation done. We take the fine dust off every surface and track." },
  ],
};

export const deepIncluded = (extra: string): Section => ({
  kind: "included",
  accordion: true,
  hidden: !approved.deepRoomList,
  eyebrow: "What's included",
  title: "What we clean, room by room",
  lead: "The same top-to-bottom clean for lived-in, empty and just-renovated homes.",
  rooms: [
    {
      title: "All rooms",
      items: [
        "Ceiling fans, lights and aircon outsides",
        "Cobwebs, ceiling corners and tops of wardrobes",
        "Surfaces, mirrors, TV console and electronics",
        "Doors, handles, main gate, switches and skirting",
        "Cabinets and wardrobes inside and out",
        "Windows inside, frames, tracks and grilles",
        "Under and behind furniture one person can move",
        "Vacuum and mop",
      ],
    },
    {
      title: "Kitchen",
      items: [
        "Degrease countertops, backsplash and wall tiles",
        "Cabinets inside and out",
        "Fridge, stove, hob and cooker hood inside and out",
        "Oven, microwave and washing machine outsides",
        "Descale the sink and tap",
        "Window, grille and lights",
      ],
    },
    {
      title: "Bathrooms",
      items: [
        "Descale wall tiles, shower screen and taps",
        "Bathtub and shower head",
        "Toilet bowl and basin, and behind them",
        "Vanity cabinets inside and out",
        "Mirrors, exhaust fan and floor trap",
        "Window and door",
        "Scrub and mop the floor",
      ],
    },
    {
      title: "Balcony",
      strip: true,
      items: ["Sweep, scrub and mop", "Railings, glass panels inside and grilles", "Sliding door tracks and lights"],
    },
  ],
  extras: ["Every room: bins emptied and bags replaced.", extra],
});

export const deepNotIncluded = (extra: { text: string; note?: string }[]): Section => ({
  kind: "notIncluded",
  items: [
    { text: "Work above 3m" },
    { text: "Wet wiping of painted walls and ceilings", note: "tiled walls are cleaned" },
    { text: "Paint, cement, glue or silicone stains" },
    { text: "Old, hard or rust stains, damaged grout", note: "they may lighten, but we can't promise they'll go" },
    { text: "Mould treatment" },
    { text: "Exterior windows" },
    { text: "Moving heavy furniture" },
    { text: "Jet or pressure washing" },
    { text: "Aircon servicing", note: "we wipe the outsides only" },
    { text: "Curtains, blinds, sofas and mattresses", note: "book upholstery cleaning for these" },
    ...extra,
  ],
});

export const deepArrival: Item = { title: "Team arrives", text: "3 to 6 cleaners, with all the equipment and chemicals." };

export const deepGeneric = (service: string, move = false) => [
  `Hi Octo Jet, I'd like to book ${service}.`,
  "Home size (sqft or flat type):",
  ...(move ? ["Moving in or moving out:", "Home empty by then: Yes / No"] : []),
  "Postal code:",
  "Preferred date:",
  "Home type (HDB / condo / landed):",
];

/* ---------------------------------------------------------------- upholstery: mattress, sofa, carpet, curtain and blind */
export const upholsteryStrip = (): IconItem[] => [
  { icon: "plug", title: "We bring the machines", text: "And the cleaning products. You only need a power socket." },
  { icon: "tag", title: "Priced per item", text: "GST included. No platform or weekend fees." },
  { icon: "home", title: "Cleaned at your home", text: "Nothing taken away, no waiting days to get it back." },
];

export const foamMethod: Item = {
  title: "Every clean is a deep foam extraction clean",
  text: "Foam shampoo is worked deep into the fabric, then sucked back out with a wet vacuum, taking the dirt, sweat and dust mites with it.",
};

export const upholsterySiblings: Section = {
  kind: "siblings",
  eyebrow: "Book them together",
  title: "Our upholstery cleaning",
  lead: "One visit can do it all, and every item counts towards the $80 minimum.",
  items: [
    { key: "mattress-cleaning", icon: "bed", text: "Baby cot, single, queen and king." },
    { key: "sofa-cleaning", icon: "sofa", text: "Priced by seats, from a chair to a 5-seater." },
    { key: "curtain-blind-cleaning", icon: "curtain", text: "Steamed on the rail, $20 a piece." },
    { key: "carpet-cleaning", icon: "carpet", text: "Loose carpets and rugs, priced by size." },
  ],
};

/** The 3 highlight cards under "Why clean it" for the foam extraction pages. */
export const foamCards: Item[] = [
  { title: "Deep clean into the fabric", text: "Foam shampoo and extraction pull out the dirt the vacuum can't reach." },
  { title: "Dust mites, allergens and bacteria", text: "Drawn out of the fabric with the shampoo and wet vacuum." },
  { title: "Stain and spot treatment", text: "Every stain you point out is treated first." },
];

export const upholsteryNotIncludedTail = [
  { text: "Old, set-in or pet urine stains", note: "they may lighten, but we can't promise they'll go" },
  { text: "Mould removal", note: "spots may lighten, but we can't promise they'll go" },
  { text: "Moving heavy furniture" },
  { text: "Taking items away", note: "we clean everything at your home" },
];

export const upholsteryPrepTail = ["Book the lift, or get management's approval at a condo", "Tell us where we can park"];

export const upholsteryArrival: Item = { title: "We come to you", text: "We bring the machines. You only need a power socket." };

export const upholsteryGeneric = (service: string, example: string) => [
  `Hi Octo Jet, I'd like to book ${service}.`,
  `Items and sizes (e.g. ${example}):`,
  "Postal code:",
  "Preferred date:",
  "($80 minimum per visit, unless added to a deep clean)",
];
