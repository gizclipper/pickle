/* =====================================================================================
   SERVICES & PRICES — edit this file to change what each service page lists.

   Each service page (/services/<key>) shows the items under its key, in this order.

   To ADD an item, copy a line like this one into the right list:

       { name: "Weekly visits", description: "One visit a week, 3 hours.", price: 90, unit: "visit" },

   Fields:
     name         required  The item's name.
     description  required  One or two short sentences.
     price        optional  A number in Singapore dollars, e.g. 90 or 89.50.
                            Leave it out to show "Quote on request".
     from         optional  true shows "From S$90" (a starting price).
     unit         optional  Shown after the price: "visit" → "S$90 / visit".

   Each service can also have a `note`, shown under its list (e.g. what prices include).

   The keys (housekeeping, sofa-mattress, …) must match the services in content.ts.
   A typo stops the build with a message naming the bad key, so nothing broken goes live.

   The items below are STARTERS to show the layout: check the names and descriptions and
   add your prices before publishing.
   ===================================================================================== */

export type PriceItem = {
  name: string;
  description: string;
  price?: number;
  from?: boolean;
  unit?: string;
};

export type ServicePrices = { items: PriceItem[]; note?: string };

export const prices: Record<string, ServicePrices> = {
  /* ------------------------------------------------------------- Residential */
  "housekeeping": {
    items: [
      { name: "Weekly housekeeping", description: "A regular cleaner on the same day each week." },
      { name: "Fortnightly housekeeping", description: "A visit every two weeks to keep things in order." },
      { name: "One-off visit", description: "A single general clean, booked when you need it." },
    ],
  },
  "sofa-mattress": {
    items: [
      { name: "Fabric sofa", description: "Cleaning of fabric sofas, priced by the number of seats." },
      { name: "Leather sofa", description: "Cleaning and conditioning of leather sofas." },
      { name: "Mattress", description: "Single, queen or king mattresses, cleaned in your home." },
    ],
  },
  "deep-cleaning": {
    items: [
      { name: "Move-in / move-out clean", description: "An empty home cleaned top to bottom, before or after a move." },
      { name: "Spring clean", description: "A thorough clean of a lived-in home, room by room." },
      { name: "Post-renovation clean", description: "Dust and debris cleared after building works." },
    ],
  },
  "curtain": {
    items: [
      { name: "Day curtains", description: "Taken down, cleaned and rehung, priced per panel." },
      { name: "Night curtains", description: "Heavier curtains, taken down, cleaned and rehung." },
    ],
  },
  "carpet": {
    items: [
      { name: "Rug", description: "Loose rugs, priced by size." },
      { name: "Wall-to-wall carpet", description: "Fitted carpet, priced by floor area." },
    ],
  },

  /* ------------------------------------------------------------- Commercial */
  "restaurants": {
    items: [
      { name: "Daily after-service clean", description: "Kitchen, dining area and restrooms after closing." },
      { name: "Kitchen deep clean", description: "Hoods, burners, walls and floors, scheduled monthly or quarterly." },
    ],
  },
  "supermarket": {
    items: [
      { name: "Daily store clean", description: "Aisles and floors cleaned before or after trading." },
      { name: "High-area cleaning", description: "Ceilings, vents and top shelves, scheduled periodically." },
    ],
  },
  "offices": {
    items: [
      { name: "Regular office clean", description: "Daily or weekly, after hours or in the day." },
      { name: "One-off office clean", description: "A single clean, for a move or before an event." },
    ],
  },
  "event-space": {
    items: [
      { name: "Pre-event clean", description: "The venue cleaned and ready before the doors open." },
      { name: "Post-event clean-up", description: "Clean-up after the last guest leaves." },
    ],
  },
};

/** "S$90", "From S$90 / visit", or "Quote on request". */
export function formatPrice(item: PriceItem): string {
  if (item.price === undefined) return "Quote on request";
  const amount = `S$${item.price.toLocaleString("en-SG", { minimumFractionDigits: item.price % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  return `${item.from ? "From " : ""}${amount}${item.unit ? ` / ${item.unit}` : ""}`;
}
