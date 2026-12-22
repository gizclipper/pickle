// The housekeeping plan and package (hours) the visitor picked, shared by the plan cards and the
// sticky bar. Server rendering (and visitors without JavaScript) see the weekly plan with the
// "Most booked" package, which is the default until someone taps another card.

import { useSyncExternalStore } from "react";
import type { HousekeepingPlan } from "../../data";

type State = { plan: HousekeepingPlan; hours: number | null };

let state: State = { plan: "regular", hours: null };
const initial = state;
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export const setPlan = (plan: HousekeepingPlan) => set({ plan });
export const setHours = (hours: number) => set({ hours });

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** The plan and the selected hours (null = the "Most booked" package). */
export function useSelection(): State {
  return useSyncExternalStore(subscribe, () => state, () => initial);
}
