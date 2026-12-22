// What each price row books, built in one place: the card's Book button and the sticky bar
// (when that row is selected) use the same link, so they always book the same item and price.

import type { Addon, CurtainRow, HomeSizeRow } from "../../data";
import { duration, hours, money } from "../format";
import { deepRowMessage, itemRowMessage, quoteMessage } from "../whatsapp";

/** A selectable price row, as the sticky bar shows it. */
export type PickOption = { id: string; title: string; detail: string; price: string; href: string; quote: boolean };

/** A card on the mattress, sofa, carpet or curtain page. */
export type SizeCard = { label: string; spec?: string; minutes?: number; price?: number; quote: boolean; quoteLine: string };

const priced = (r: { price?: number; quote: boolean }) => !r.quote && r.price !== undefined;

export function rowHref(r: HomeSizeRow, service: string, move: boolean, addons: Addon[] = []) {
  return priced(r)
    ? deepRowMessage({ service, label: r.label, price: r.price!, move, addons })
    : quoteMessage({ service, label: r.label, sizeLine: "Home size (sqft) and type (landed, condo, HDB):" });
}

export function cardHref(c: SizeCard, service: string, addons: Addon[] = []) {
  return priced(c)
    ? itemRowMessage({ service, label: c.label, price: c.price!, addons })
    : quoteMessage({ service, label: c.label, sizeLine: c.quoteLine });
}

export function homeSizeOptions(rows: HomeSizeRow[], service: string, move: boolean, addons?: Addon[]): PickOption[] {
  return rows.map((r) => ({
    id: r.label,
    title: r.label,
    detail: r.team && r.hours ? `Team of ${r.team} · ${hours(r.hours)}` : "Priced from your home's size",
    price: priced(r) ? money(r.price!) : "Quote",
    href: rowHref(r, service, move, addons),
    quote: !priced(r),
  }));
}

export function cardOptions(cards: SizeCard[], service: string, addons?: Addon[]): PickOption[] {
  return cards.map((c) => ({
    id: c.label,
    title: c.label,
    detail: c.minutes ? duration(c.minutes) : c.spec ?? "Priced from a photo",
    price: priced(c) ? money(c.price!) : "Quote",
    href: cardHref(c, service, addons),
    quote: !priced(c),
  }));
}

export function curtainCards(rows: CurtainRow[]): SizeCard[] {
  return rows.map((r) => ({
    label: r.item,
    spec: [r.unit && !r.quote ? `per ${r.unit}` : undefined, r.description].filter(Boolean).join(" · "),
    minutes: r.minutes,
    price: r.price,
    quote: r.quote,
    quoteLine: "How many windows, and roughly how wide:",
  }));
}
