// Mattress, sofa and carpet: one card per size. Tap a card to select it for the sticky bar
// (pick.tsx); its Book button books it directly.

import type { Addon } from "../../data";
import { Button } from "../../ui";
import { duration, money } from "../format";
import { AddOnsBox, MinimumNote, SizeGuide } from "./boxes";
import { cardHref, type SizeCard } from "./options";
import { PickCard } from "./pick";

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
    <>
      <p className="r-pick-hint">Tap a size to select it, then book it from the bar below.</p>
      <ul className="r-cards">
        {cards.map((c) => {
          const priced = !c.quote && c.price !== undefined;
          return (
            <PickCard key={c.label} id={c.label} label={`${c.label}, ${priced ? money(c.price!) : "quote"}`} className="r-card">
              <h3 className="r-card__name">{c.label}</h3>
              {c.spec && <p className="r-card__spec">{c.spec}</p>}
              <p className="r-card__time">{c.minutes ? duration(c.minutes) : priced || /photo/i.test(c.spec ?? "") ? "" : "Priced from a photo"}</p>
              <p className={`r-card__price ${priced ? "" : "r-card__price--quote"}`}>{priced ? money(c.price!) : "Quote"}</p>
              <Button href={cardHref(c, service, addons)} external size="sm" variant="outline">{priced ? "Book" : "Ask for a quote"}</Button>
            </PickCard>
          );
        })}
      </ul>
    </>
  );
}
