import { parseISO } from "date-fns";

/** Fixed "now" of the sample data, so server and client render the same day. */
export const SAMPLE_NOW = "2026-12-14T10:20:00";

/** Returns the sample "now" as a local date. */
export function sampleNow() {
  return parseISO(SAMPLE_NOW);
}
