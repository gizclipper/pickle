"use client";

// Tap a price row to select it; the sticky bar at the bottom of the phone screen then shows it
// and books it. Used by the deep-clean table and the item cards (housekeeping has its own, in
// hourly-plans.tsx). Before any tap the bar shows the page's "From $X" and its general message.

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { Button } from "../../ui";
import type { PickOption } from "./options";

let picked: string | null = null;
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
function setPicked(id: string) {
  picked = id;
  listeners.forEach((l) => l());
}
const usePicked = () => useSyncExternalStore(subscribe, () => picked, () => null);

/** One selectable row or card. Its content is rendered on the server and passed in. */
export function PickCard({ id, label, as = "li", role, className, children }: { id: string; label: string; as?: "li" | "div"; role?: string; className: string; children: ReactNode }) {
  const on = usePicked() === id;
  const Tag = as;
  const inputId = `pick-${id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
  return (
    <Tag role={role} className={`${className} r-card--pick ${on ? "r-card--selected" : ""}`} onClick={() => setPicked(id)}>
      <input type="radio" name="pick" id={inputId} className="sr-only" checked={on} onChange={() => setPicked(id)} aria-label={label} />
      <span className="r-card__check" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
      </span>
      {children}
    </Tag>
  );
}

/** The sticky bar: the selected row, or the page's starting price before anything is tapped. */
export function PickSticky({ options, from, line, href }: { options: PickOption[]; from: string; line: string; href: string }) {
  const id = usePicked();
  const o = options.find((x) => x.id === id);
  return (
    <>
      <span className={`r-sticky__text ${o ? "r-sticky__text--live" : ""}`} key={o?.id ?? "from"} aria-live="polite">
        <strong>{o ? `${o.title} · ${o.price}` : from}</strong>
        <small>{o ? o.detail : line}</small>
      </span>
      <Button href={o?.href ?? href} external size="sm">{o?.quote ? "Ask for a quote" : "Book on WhatsApp"}</Button>
    </>
  );
}
