"use client";

// Housekeeping: a 3-way plan toggle and a card per package (number of hours), each with its own
// Book button. Without JavaScript the weekly prices show.

import { useState } from "react";
import { approved } from "../../owner-approvals";
import type { HousekeepingPlan, HousekeepingRow } from "../../data";
import { Button } from "../../ui";
import { money } from "../format";
import { housekeepingMessage, planNames } from "../whatsapp";

const PLANS: HousekeepingPlan[] = ["regular", "one_off", "same_day"];

const NOTES: Record<HousekeepingPlan, string> = {
  regular:
    "Weekly or fortnightly: the same cleaner, on the same day and time. 4-booking minimum: the first 4 bookings are paid upfront and can't be cancelled or refunded. After that, stop anytime with 48 hours' notice.",
  one_off: "A single visit, whenever you need it, with whichever cleaner is free.",
  same_day: "For today or tomorrow, at the weekly price. Same-day and next-day bookings are final: they can't be cancelled, rescheduled or refunded.",
};

export function HourlyPlans({ rows }: { rows: HousekeepingRow[] }) {
  const [plan, setPlan] = useState<HousekeepingPlan>("regular");
  const cards = rows.filter((r) => r.plan === plan).sort((a, b) => a.hours - b.hours);
  const oneOff = (h: number) => rows.find((r) => r.plan === "one_off" && r.hours === h)?.price;
  return (
    <>
      <div className="r-toggle" role="radiogroup" aria-label="How often">
        {PLANS.map((p) => (
          <button key={p} type="button" role="radio" aria-checked={plan === p} className="r-toggle__opt" onClick={() => setPlan(p)}>
            {planNames[p]}
          </button>
        ))}
      </div>
      <p className="r-toggle__note" aria-live="polite">{NOTES[plan]}</p>
      <ul className="r-cards r-cards--3">
        {cards.map((r) => {
          const was = oneOff(r.hours);
          const flag = approved.mostBooked && r.popular;
          return (
            <li key={r.hours} className={`r-card ${flag ? "r-card--hl" : ""}`}>
              {flag && <span className="oj-badge oj-badge--navy r-card__flag">Most booked</span>}
              <h3 className="r-card__name">{r.hours} hours</h3>
              <p className="r-card__spec">{money(Math.round((r.price / r.hours) * 100) / 100)} an hour</p>
              <div className="r-card__foot">
                <p className="r-card__price">
                  {was !== undefined && r.price < was && <s className="r-card__was">{money(was)}</s>} {money(r.price)}
                </p>
                <Button href={housekeepingMessage({ plan, hours: r.hours, price: r.price })} external size="sm" variant={flag ? "primary" : "outline"}>
                  Book
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
