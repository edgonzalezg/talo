"use client";

import FullCalendar, {
  type CalendarController,
  type EventApi,
} from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import "@fullcalendar/react/skeleton.css";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import { addMinutes } from "date-fns";
import { SAMPLE_NOW } from "@/shared/lib/clock";
import { toLocalIso } from "../model/range";
import type { PlannerEvent, PlannerView } from "../model/types";
import { calendarTheme } from "./calendar-theme";

const plugins = [dayGridPlugin, timeGridPlugin, interactionPlugin];

interface CalendarProps {
  controller: CalendarController;
  initialView: PlannerView;
  events: PlannerEvent[];
  onOpen: (eventId: string) => void;
  /** Runs when empty time is picked; whole days come without hours. */
  onPick: (start: Date, end: Date, wholeDay: boolean) => void;
  onReschedule: (eventId: string, start: string, end: string) => void;
  onDatesChange: (view: PlannerView, date: Date) => void;
}

/** Calendar grid where events can be opened, dragged and resized. */
export function Calendar({
  controller,
  initialView,
  events,
  onOpen,
  onPick,
  onReschedule,
  onDatesChange,
}: CalendarProps) {
  const handleChange = ({ event }: { event: EventApi }) => {
    if (!event.start) return;
    const end = event.end ?? addMinutes(event.start, 30);
    onReschedule(event.id, toLocalIso(event.start), toLocalIso(end));
  };

  return (
    <FullCalendar
      {...calendarTheme}
      controller={controller}
      plugins={plugins}
      initialView={initialView}
      initialDate={SAMPLE_NOW}
      now={SAMPLE_NOW}
      headerToolbar={false}
      firstDay={1}
      height="auto"
      events={events}
      editable
      selectable
      nowIndicator
      allDaySlot={false}
      dayMaxEvents={3}
      slotMinTime="07:00:00"
      slotMaxTime="20:00:00"
      fixedWeekCount={false}
      eventDisplay="block"
      eventTimeFormat={{
        hour: "numeric",
        minute: "2-digit",
        omitZeroMinute: true,
        meridiem: "short",
      }}
      eventClick={({ event }) => onOpen(event.id)}
      select={({ start, end, allDay }) => onPick(start, end, allDay)}
      eventDrop={handleChange}
      eventResize={handleChange}
      datesSet={({ view }) =>
        onDatesChange(view.type as PlannerView, view.currentStart)
      }
    />
  );
}
