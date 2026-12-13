import {
  addDays,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import type { PlannerEvent, PlannerView } from "./types";

const LOCAL_ISO = "yyyy-MM-dd'T'HH:mm:ss";

export interface PlannerRange {
  start: Date;
  /** First moment after the range. */
  end: Date;
}

/** Writes a date as local ISO text, without an offset. */
export function toLocalIso(date: Date) {
  return format(date, LOCAL_ISO);
}

/** Returns the days a view covers around a date; weeks start on Monday. */
export function getRange(view: PlannerView, date: Date): PlannerRange {
  if (view === "timeGridDay") {
    return { start: startOfDay(date), end: addDays(startOfDay(date), 1) };
  }
  if (view === "timeGridWeek") {
    const week = { weekStartsOn: 1 } as const;
    return {
      start: startOfWeek(date, week),
      end: addDays(startOfDay(endOfWeek(date, week)), 1),
    };
  }
  return {
    start: startOfMonth(date),
    end: addDays(startOfDay(endOfMonth(date)), 1),
  };
}

/** Writes a range as text, such as `Dec 14 – 20`. */
export function formatRange({ start, end }: PlannerRange) {
  const last = addDays(end, -1);
  if (start.getTime() === last.getTime()) return format(start, "EEEE, MMM d");
  return `${format(start, "MMM d")} – ${format(last, isSameMonth(start, last) ? "d" : "MMM d")}`;
}

/** Keeps the events that start inside a range, earliest first. */
export function eventsInRange(
  events: readonly PlannerEvent[],
  { start, end }: PlannerRange,
) {
  return events
    .filter((event) => {
      const at = parseISO(event.start);
      return at >= start && at < end;
    })
    .toSorted((a, b) => a.start.localeCompare(b.start));
}
