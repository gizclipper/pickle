import type { ResidentialKey } from "../../data";
import type { ResidentialConfig } from "../types";
import carpet from "./carpet-cleaning";
import curtain from "./curtain-blind-cleaning";
import housekeeping from "./housekeeping";
import mattress from "./mattress-cleaning";
import move from "./move-in-out-cleaning";
import postReno from "./post-renovation-cleaning";
import sofa from "./sofa-cleaning";
import spring from "./spring-cleaning";

export const configs: Record<ResidentialKey, ResidentialConfig> = {
  housekeeping,
  "spring-cleaning": spring,
  "move-in-out-cleaning": move,
  "post-renovation-cleaning": postReno,
  "sofa-cleaning": sofa,
  "mattress-cleaning": mattress,
  "carpet-cleaning": carpet,
  "curtain-blind-cleaning": curtain,
};
