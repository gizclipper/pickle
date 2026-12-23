// Mattress, sofa and carpet: one card per size, each with its own Book (or "Ask for a quote")
// button. A card priced under the $80 minimum says what it costs booked on its own.

import type { Addon } from "../../data";
import { Button } from "../../ui";
import { duration, money } from "../format";
import { minimum } from "../policies";
import { AddOnsBox, MinimumNote } from "./boxes";
import { cardHref, type SizeCard } from "./options";

export function ItemSizeCards({ cards, addons, service }: { cards: SizeCard[]; addons?: Addon[]; service: string }) {
  return (
    <>
      <PriceCards cards={cards} addons={addons} service={service} showMinimum />
      <div className="r-boxes">
        <AddOnsBox addons={addons} title="Add-ons, same visit" />
      </div>
      <MinimumNote />
    </>
  );
}

export function PriceCards({ cards, addons, service, showMinimum = false }: { cards: SizeCard[]; addons?: Addon[]; service: string; showMinimum?: boolean }) {
  return (
    <ul className="r-cards">
      {cards.map((c) => {
        const priced = !c.quote && c.price !== undefined;
        const underMin = showMinimum && priced && c.price! < minimum.dollars;
        return (
          <li key={c.label} className="r-card">
            <h3 className="r-card__name">{c.label}</h3>
            {c.spec && <p className="r-card__spec">{c.spec}</p>}
            <p className="r-card__time">{c.minutes ? duration(c.minutes) : priced || /photo/i.test(c.spec ?? "") ? "" : "Priced from a photo"}</p>
            <div className="r-card__foot">
              <p className={`r-card__price ${priced ? "" : "r-card__price--quote"}`}>{priced ? money(c.price!) : "Quote"}</p>
              {underMin && <p className="r-card__min">{money(minimum.dollars)} if booked on its own</p>}
              <Button href={cardHref(c, service, addons)} external size="sm" variant="outline">{priced ? "Book" : "Ask for a quote"}</Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
