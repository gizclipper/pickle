/** "$49", "$1,100", "$42.50". Prices are in dollars, GST included. */
export function money(dollars: number): string {
  return `$${dollars.toLocaleString("en-SG", { minimumFractionDigits: dollars % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

/** "about 30 min", "about 1 hour", "about 1 hour 30 min". */
export function duration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `about ${m} min`;
  return `about ${h} hour${h > 1 ? "s" : ""}${m ? ` ${m} min` : ""}`;
}

/** "2.5 hours", "6 hours". */
export function hours(h: number): string {
  return `${h} hour${h === 1 ? "" : "s"}`;
}
