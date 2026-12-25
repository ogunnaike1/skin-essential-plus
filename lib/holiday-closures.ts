/**
 * Holiday closures: dates (YYYY-MM-DD, inclusive) when no appointments can be
 * booked. For one-off closures, use "Blocked dates" in the admin panel instead.
 */
export const HOLIDAY_CLOSURES = [
  {
    from: "2026-12-25",
    to: "2026-12-25",
    reason: "We are closed on Christmas Day. Please choose another date.",
  },
  {
    from: "2026-12-30",
    to: "2027-01-10",
    reason:
      "We are closed for the holidays from 30th December 2026 to 10th January 2027. Bookings are open from 11th January.",
  },
] as const;

/** Returns the closure message for a date, or null if it isn't a holiday closure. */
export function getHolidayClosure(date: string): string | null {
  return HOLIDAY_CLOSURES.find((c) => date >= c.from && date <= c.to)?.reason ?? null;
}
