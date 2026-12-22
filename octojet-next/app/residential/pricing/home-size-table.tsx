// Deep cleans (spring, move in / out, post renovation): one row per home size. Tap a row to
// select it for the sticky bar (pick.tsx); its Book button books it directly.

import type { Addon, HomeSizeRow } from "../../data";
import { Button } from "../../ui";
import { hours, money } from "../format";
import { AddOnsBox, AppliancesBox } from "./boxes";
import { rowHref } from "./options";
import { PickCard } from "./pick";

export function HomeSizeTable({ rows, addons, service, move }: { rows: HomeSizeRow[]; addons?: Addon[]; service: string; move: boolean }) {
  return (
    <>
      <p className="r-pick-hint">Tap your home size to select it, then book it from the bar below.</p>
      <div className="r-table" role="table" aria-label={`${service} prices by home size`}>
        <div className="r-table__head" role="row">
          <span role="columnheader">Home size</span>
          <span role="columnheader">Team</span>
          <span role="columnheader">Time</span>
          <span role="columnheader">Price</span>
          <span role="columnheader"><span className="sr-only">Book</span></span>
        </div>
        {rows.map((r) => {
          const priced = !r.quote && r.price !== undefined;
          return (
            <PickCard key={r.label} id={r.label} label={`${r.label}, ${priced ? money(r.price!) : "quote"}`} as="div" role="row" className={`r-table__row ${r.highlight ? "r-table__row--hl" : ""}`}>
              <span className="r-table__size" role="cell">{r.label}</span>
              <span className="r-table__team" role="cell" data-time={r.hours ? hours(r.hours) : ""}>{r.team ? `Team of ${r.team}` : "–"}</span>
              <span className="r-table__time" role="cell">{r.hours ? hours(r.hours) : "–"}</span>
              <span className="r-table__price" role="cell">{priced ? money(r.price!) : "Quote"}</span>
              <span className="r-table__book" role="cell">
                <Button href={rowHref(r, service, move, addons)} external size="sm" variant="outline">
                  {priced ? "Book" : "Ask for a quote"}
                </Button>
              </span>
            </PickCard>
          );
        })}
      </div>
      <p className="r-help">Not sure of your home&rsquo;s size? It&rsquo;s on your HDB lease or condo floor plan, or just tell us your flat type on WhatsApp.</p>
      <div className="r-boxes">
        <AppliancesBox />
        <AddOnsBox addons={addons} />
      </div>
    </>
  );
}
