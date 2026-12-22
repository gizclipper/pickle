"use client";

// Housekeeping: a 3-way plan toggle and a card per package (number of hours). Tapping a card
// selects it; the sticky bar at the bottom of the phone screen shows the selected package and
// books it. Without JavaScript the weekly prices show, with the "Most booked" package selected.

import type { HousekeepingPlan, HousekeepingRow } from "../../data";
import { Button } from "../../ui";
import { money } from "../format";
import { housekeepingMessage, planNames } from "../whatsapp";
import { setHours, setPlan, useSelection } from "./plan-store";

const PLANS: HousekeepingPlan[] = ["regular", "one_off", "same_day"];

const NOTES: Record<HousekeepingPlan, string> = {
  regular: "Weekly or fortnightly: the same cleaner, on the same day and time. No lock-in; stop anytime with 24 hours' notice before the next visit.",
  one_off: "A single visit, whenever you need it, with whichever cleaner is free.",
  same_day: "For today or tomorrow, at the weekly price. Same-day and next-day bookings can't be cancelled or refunded.",
};

/** The selected package in the current plan: the tapped one, else "Most booked", else the first. */
function selected(rows: HousekeepingRow[], plan: HousekeepingPlan, hours: number | null) {
  const inPlan = rows.filter((r) => r.plan === plan);
  return inPlan.find((r) => r.hours === hours) ?? inPlan.find((r) => r.popular) ?? inPlan[0];
}

export function HourlyPlans({ rows }: { rows: HousekeepingRow[] }) {
  const { plan, hours } = useSelection();
  const cards = rows.filter((r) => r.plan === plan).sort((a, b) => a.hours - b.hours);
  const pick = selected(rows, plan, hours);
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
      <p className="r-pick-hint">Tap a package to select it, then book it from the bar below.</p>
      <ul className="r-cards r-cards--3" role="radiogroup" aria-label="Package">
        {cards.map((r) => {
          const was = oneOff(r.hours);
          const on = pick?.hours === r.hours;
          const id = `hk-${r.hours}`;
          return (
            // The whole card selects the package; the Book link inside still books it directly.
            <li key={r.hours} className={`r-card r-card--pick ${on ? "r-card--selected" : ""}`} onClick={() => setHours(r.hours)}>
              <input type="radio" name="hk-package" id={id} className="sr-only" checked={on} onChange={() => setHours(r.hours)} />
              <span className="r-card__check" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
              {r.popular && <span className="oj-badge oj-badge--navy r-card__flag">Most booked</span>}
              <label htmlFor={id} className="r-card__name">{r.hours} hours</label>
              <p className="r-card__spec">{money(Math.round((r.price / r.hours) * 100) / 100)} an hour</p>
              <p className="r-card__price">
                {was !== undefined && r.price < was && <s className="r-card__was">{money(was)}</s>} {money(r.price)}
              </p>
              <Button href={housekeepingMessage({ plan, hours: r.hours, price: r.price })} external size="sm" variant={on ? "primary" : "outline"}>
                Book
              </Button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** The sticky bar's price and button for housekeeping, following the plan and the selected package. */
export function HousekeepingSticky({ rows }: { rows: HousekeepingRow[] }) {
  const { plan, hours } = useSelection();
  const pick = selected(rows, plan, hours);
  if (!pick) return null;
  return (
    <>
      {/* key: the text re-mounts on every change, which replays its highlight animation. */}
      <span className="r-sticky__text r-sticky__text--live" key={`${plan}-${pick.hours}`} aria-live="polite">
        <strong>{pick.hours} hours · {money(pick.price)}</strong>
        <small>{planNames[plan]}{pick.popular ? " · Most booked" : ""}</small>
      </span>
      <Button href={housekeepingMessage({ plan, hours: pick.hours, price: pick.price })} external size="sm">Book on WhatsApp</Button>
    </>
  );
}
