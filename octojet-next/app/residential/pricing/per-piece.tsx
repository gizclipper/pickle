// Curtains and blinds: priced per piece, plus the take-down quote card.

import type { CurtainRow } from "../../data";
import { MinimumNote, PieceCountBox } from "./boxes";
import { PriceCards } from "./item-size-cards";

export function PerPiece({ rows, service }: { rows: CurtainRow[]; service: string }) {
  const cards = rows.map((r) => ({
    label: r.item,
    spec: [r.unit && !r.quote ? `per ${r.unit}` : undefined, r.description].filter(Boolean).join(" · "),
    minutes: r.minutes,
    price: r.price,
    quote: r.quote,
    quoteLine: "How many windows, and roughly how wide:",
  }));
  return (
    <>
      <PriceCards cards={cards} service={service} />
      <div className="r-boxes">
        <PieceCountBox />
      </div>
      <MinimumNote />
    </>
  );
}
