import { getPerson } from "@/shared/lib/people";
import type { Activity, KindId } from "../data";

interface ActivityFilter {
  person: string;
  kind: KindId | "all";
}

/** Keeps what one person did, of one kind; `all` keeps everything. */
export function filterActivities(
  items: readonly Activity[],
  { person, kind }: ActivityFilter,
) {
  return items.filter(
    (item) =>
      (person === "all" || item.person === person) &&
      (kind === "all" || item.kind === kind),
  );
}

/** Groups the history by day, in the same order. */
export function groupByDay(items: readonly Activity[]) {
  const days = new Map<string, Activity[]>();
  for (const item of items) {
    const day = item.at.slice(0, 10);
    days.set(day, [...(days.get(day) ?? []), item]);
  }
  return [...days].map(([day, entries]) => ({ day, entries }));
}

/** Quotes a value; text that a spreadsheet would run as a formula gets a quote mark first. */
function toCell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

/** Writes the history as CSV, one line per action. */
export function toCsv(items: readonly Activity[]) {
  const rows = items.map(({ at, person, kind, action }) => [
    at,
    getPerson(person).name,
    kind,
    action,
  ]);
  return [["When", "Who", "Kind", "What"], ...rows]
    .map((row) => row.map(toCell).join(","))
    .join("\r\n");
}
