// The housekeeping plan the visitor picked, shared by the plan cards and the sticky bar.
// Server rendering (and visitors without JavaScript) always see "regular", the weekly prices.

import { useSyncExternalStore } from "react";
import type { HousekeepingPlan } from "../../data";

let plan: HousekeepingPlan = "regular";
const listeners = new Set<() => void>();

export function setPlan(p: HousekeepingPlan) {
  plan = p;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function usePlan(): HousekeepingPlan {
  return useSyncExternalStore(subscribe, () => plan, () => "regular");
}
