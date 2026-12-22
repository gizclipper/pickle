// Curtains and blinds: priced per piece, plus the take-down quote card.

import type { CurtainRow } from "../../data";
import { MinimumNote, PieceCountBox } from "./boxes";
import { PriceCards } from "./item-size-cards";
import { curtainCards } from "./options";

export function PerPiece({ rows, service }: { rows: CurtainRow[]; service: string }) {
  return (
    <>
      <PriceCards cards={curtainCards(rows)} service={service} />
      <div className="r-boxes">
        <PieceCountBox />
      </div>
      <MinimumNote />
    </>
  );
}
