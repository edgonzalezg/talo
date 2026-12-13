"use client";

import { format } from "date-fns";
import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { MonthCalendar } from "@/shared/ui/month-calendar";
import type { PlannerEvent } from "../model/types";

interface DayAsideProps {
  date: Date;
  events: readonly PlannerEvent[];
  onDateChange: (isoDate: string) => void;
  onOpen: (eventId: string) => void;
}

/** Month picker and list of the day, beside the day view. */
export function DayAside({ date, events, onDateChange, onOpen }: DayAsideProps) {
  return (
    <aside className="hidden w-72 shrink-0 border-s border-line lg:block">
      <MonthCalendar
        label="Choose a day"
        value={format(date, "yyyy-MM-dd")}
        onValueChange={onDateChange}
        className="border-b border-line"
      />
      <ul className="stagger">
        {events.map((event) => (
          <li key={event.id} className="border-b border-line-faint">
            <button
              type="button"
              onClick={() => onOpen(event.id)}
              className="w-full px-4 py-3 text-start text-sm -outline-offset-2 hover:bg-sunken"
            >
              <span className="block font-medium">{event.title}</span>
              <span className="block text-ink-subtle">
                {formatDate(event.start, "h:mm")} to{" "}
                {formatDate(event.end, "h:mm a")}
              </span>
              <span className="block text-ink-subtle">
                {event.people.map((id) => getPerson(id).name).join(", ")}
              </span>
            </button>
          </li>
        ))}
        {events.length === 0 && (
          <li className="px-4 py-3 text-sm text-ink-subtle">
            Nothing planned for this day.
          </li>
        )}
      </ul>
    </aside>
  );
}
