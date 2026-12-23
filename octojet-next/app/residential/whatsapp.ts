// Pre-filled WhatsApp messages for the residential pages. Every price in a message comes from
// the same Supabase row as the card it sits on, so a price edit changes both.

import { contact } from "../content";
import type { Addon, HousekeepingPlan } from "../data";
import { money } from "./format";

const PAYNOW = "(I understand payment by PayNow confirms the booking.)";
const MINIMUM = "($80 minimum per visit, unless added to a deep clean)";

/** https://wa.me/6587427866?text=… using the number in content.ts. */
export function waLink(lines: string | string[]): string {
  const text = Array.isArray(lines) ? lines.join("\n") : lines;
  return `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

// The general "Book Now" message: the header button, hero buttons and floating bubble.
export const bookNowLink = waLink(["Hi Octo Jet, I'd like to book a clean.", "Service:", "Postal code:", "Preferred date:"]);

const addonList = (addons: Addon[]) => addons.map((a) => `${a.name} ${money(a.price)}${a.unit ? ` ${a.unit}` : ""}`).join(", ");

/** A row of a deep-clean table: spring, move in / out, post renovation. */
export function deepRowMessage({ service, label, price, move, addons }: { service: string; label: string; price: number; move: boolean; addons: Addon[] }) {
  return waLink([
    `Hi Octo Jet, I'd like to book ${service}, ${label} (${money(price)}).`,
    ...(move ? ["Moving in or moving out:", "Home empty by then: Yes / No"] : []),
    ...(addons.length ? [`Add-ons (${addonList(addons)}):`] : []),
    "Postal code:",
    "Preferred date:",
    "Home type (HDB / condo / landed):",
    PAYNOW,
  ]);
}

/** A priced item: a mattress or sofa size, a carpet size, a curtain or blind piece. */
export function itemRowMessage({ service, label, price, addons }: { service: string; label: string; price: number; addons: Addon[] }) {
  return waLink([
    `Hi Octo Jet, I'd like to book ${service}: ${label} (${money(price)}).`,
    "How many:",
    ...addons.map((a) => `${a.name} (${money(a.price)}): Yes / No`),
    "Anything else (other upholstery items):",
    "Postal code:",
    "Preferred date:",
    MINIMUM,
    PAYNOW,
  ]);
}

/** A quote row: no price on the site, so we ask for a size and a photo. */
export function quoteMessage({ service, label, sizeLine }: { service: string; label: string; sizeLine: string }) {
  return waLink([
    `Hi Octo Jet, I'd like a quote for ${service}: ${label}.`,
    sizeLine,
    "A photo:",
    "Postal code:",
    "Preferred date:",
  ]);
}

export const planNames: Record<HousekeepingPlan, string> = {
  regular: "Weekly / fortnightly",
  one_off: "One-off",
  same_day: "Same day / next day",
};

/** A housekeeping plan card. */
export function housekeepingMessage({ plan, hours, price }: { plan: HousekeepingPlan; hours: number; price: number }) {
  const lines = [`Hi Octo Jet, I'd like to book housekeeping: ${hours} hours, ${planNames[plan].toLowerCase()} (${money(price)}).`];
  if (plan === "regular") lines.push("Weekly or fortnightly:", "Preferred day and time:");
  else if (plan === "same_day") lines.push("Today or tomorrow:", "Preferred time:");
  else lines.push("Preferred date and time:");
  lines.push("Postal code:", "Home type (HDB / condo / landed):", PAYNOW);
  if (plan === "same_day") lines.push("(I understand same-day and next-day bookings can't be cancelled, rescheduled or refunded.)");
  if (plan === "regular") lines.push("(I understand the first 4 bookings are paid upfront and can't be cancelled or refunded.)");
  return waLink(lines);
}
