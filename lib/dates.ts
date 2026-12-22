/** Date helpers for events, which are always entered in Long Beach time. */

export const PACIFIC = "America/Los_Angeles";

/** Today's date in Long Beach as YYYY-MM-DD. */
export function pacificToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PACIFIC, year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

/** Add days to a YYYY-MM-DD date. */
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** ISO string with the right Pacific offset: ("2027-01-16", "08:00") -> "2027-01-16T08:00:00-08:00". */
export function pacificIso(date: string, time: string): string {
  const wall = `${date}T${time.slice(0, 5)}:00`;
  const offset = new Intl.DateTimeFormat("en-US", { timeZone: PACIFIC, timeZoneName: "longOffset" })
    .formatToParts(new Date(`${wall}-08:00`))
    .find((p) => p.type === "timeZoneName")!
    .value.replace("GMT", "");
  return `${wall}${offset}`;
}
