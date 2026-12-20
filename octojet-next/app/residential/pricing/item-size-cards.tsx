// Mattress, sofa and carpet: one card per size.

import type { Addon } from "../../data";
import { Button } from "../../ui";
import { duration, money } from "../format";
import { itemRowMessage, quoteMessage } from "../whatsapp";
import { AddOnsBox, MinimumNote, SizeGuide } from "./boxes";

export type SizeCard = { label: string; spec?: string; minutes?: number; price?: number; quote: boolean; quoteLine: string };

export function ItemSizeCards({ cards, addons, service, sizeGuide }: { cards: SizeCard[]; addons?: Addon[]; service: string; sizeGuide?: string }) {
  return (
    <>
      {sizeGuide && <SizeGuide text={sizeGuide} />}
      <PriceCards cards={cards} addons={addons} service={service} />
      <div className="r-boxes">
        <AddOnsBox addons={addons} title="Add-ons, same visit" />
      </div>
      <MinimumNote />
    </>
  );
}

export function PriceCards({ cards, addons, service }: { cards: SizeCard[]; addons?: Addon[]; service: string }) {
  return (
    <ul className="r-cards">
      {cards.map((c) => {
        const priced = !c.quote && c.price !== undefined;
        const href = priced
          ? itemRowMessage({ service, label: c.label, price: c.price!, addons: addons ?? [] })
          : quoteMessage({ service, label: c.label, sizeLine: c.quoteLine });
        return (
          <li key={c.label} className="r-card">
            <h3 className="r-card__name">{c.label}</h3>
            {c.spec && <p className="r-card__spec">{c.spec}</p>}
            <p className="r-card__time">{c.minutes ? duration(c.minutes) : priced ? "" : "Priced from a photo"}</p>
            <p className={`r-card__price ${priced ? "" : "r-card__price--quote"}`}>{priced ? money(c.price!) : "Quote"}</p>
            <Button href={href} external size="sm" variant={priced ? "primary" : "outline"}>{priced ? "Book" : "Ask for a quote"}</Button>
          </li>
        );
      })}
    </ul>
  );
}
