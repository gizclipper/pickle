// What each price row's Book button books, built in one place.

import type { Addon, CurtainRow, HomeSizeRow } from "../../data";
import { deepRowMessage, itemRowMessage, quoteMessage } from "../whatsapp";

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
