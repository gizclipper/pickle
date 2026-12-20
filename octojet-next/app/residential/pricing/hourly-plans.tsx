"use client";

// Housekeeping: a 3-way plan toggle and a card per number of hours. The Book links and the
// sticky bar follow the toggle. Without JavaScript the weekly prices show.

import type { HousekeepingPlan, HousekeepingRow } from "../../data";
import { Button } from "../../ui";
import { money } from "../format";
import { housekeepingMessage, planNames } from "../whatsapp";
import { setPlan, usePlan } from "./plan-store";

const PLANS: HousekeepingPlan[] = ["regular", "one_off", "same_day"];

const NOTES: Record<HousekeepingPlan, string> = {
  regular: "Weekly or fortnightly: the same cleaner, on the same day and time. No lock-in; stop anytime with 24 hours' notice before the next visit.",
  one_off: "A single visit, whenever you need it, with whichever cleaner is free.",
  same_day: "For today or tomorrow, at the weekly price. Same-day and next-day bookings can't be cancelled or refunded.",
};

export function HourlyPlans({ rows }: { rows: HousekeepingRow[] }) {
  const plan = usePlan();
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
          return (
            <li key={r.hours} className={`r-card ${r.popular ? "r-card--hl" : ""}`}>
              {r.popular && <span className="oj-badge oj-badge--navy r-card__flag">Most booked</span>}
              <h3 className="r-card__name">{r.hours} hours</h3>
              <p className="r-card__spec">{money(Math.round((r.price / r.hours) * 100) / 100)} an hour</p>
              <p className="r-card__price">
                {was !== undefined && r.price < was && <s className="r-card__was">{money(was)}</s>} {money(r.price)}
              </p>
              <Button href={housekeepingMessage({ plan, hours: r.hours, price: r.price })} external size="sm" variant={r.popular ? "primary" : "outline"}>
                Book
              </Button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** The sticky bar's price and button for housekeeping: "3 hours · $60", following the toggle. */
export function HousekeepingSticky({ rows }: { rows: HousekeepingRow[] }) {
  const plan = usePlan();
  const inPlan = rows.filter((r) => r.plan === plan);
  const pick = inPlan.find((r) => r.popular) ?? inPlan[0];
  if (!pick) return null;
  return (
    <>
      <span className="r-sticky__text">
        <strong>{pick.hours} hours · {money(pick.price)}</strong>
        <small>{planNames[plan]}</small>
      </span>
      <Button href={housekeepingMessage({ plan, hours: pick.hours, price: pick.price })} external size="sm">Book on WhatsApp</Button>
    </>
  );
}
