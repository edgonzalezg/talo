"use client";

import { useCalendarController } from "@fullcalendar/react";
import { Suspense, useState } from "react";
import { toast } from "sonner";
import { sampleNow } from "@/shared/lib/clock";
import { formatDate } from "@/shared/lib/format";
import { Sheet } from "@/shared/ui/sheet";
import { Calendar } from "./components/calendar";
import { DayAside } from "./components/day-aside";
import { EventDialog, type EventTarget } from "./components/event-dialog";
import { PlannerToolbar } from "./components/planner-toolbar";
import { eventsInRange, getRange, toLocalIso } from "./model/range";
import { usePlanner } from "./model/store";
import type { PlannerEvent, PlannerView } from "./model/types";

const INITIAL_VIEW: PlannerView = "dayGridMonth";

/** Returns the default slot for a new event on a day, from 9 to 10. */
function morningOf(date: Date) {
  const day = toLocalIso(date).slice(0, 10);
  return { start: `${day}T09:00:00`, end: `${day}T10:00:00` };
}

/** Shared schedule by day, week or month. */
export function Planner() {
  const { events, save, reschedule, remove } = usePlanner();
  const controller = useCalendarController();
  const [view, setView] = useState<PlannerView>(INITIAL_VIEW);
  const [date, setDate] = useState(sampleNow);
  const [target, setTarget] = useState<EventTarget | null>(null);

  const range = getRange(view, date);
  const visible = eventsInRange(events, range);

  const open = (eventId: string) => {
    const event = events.find(({ id }) => id === eventId);
    if (event) setTarget({ event });
  };

  const saveEvent = (event: PlannerEvent) => {
    save(event);
    setTarget(null);
    toast(`${event.title} is set for ${formatDate(event.start, "MMM d, h:mm a")}`);
  };

  const deleteEvent = (event: PlannerEvent) => {
    remove(event.id);
    setTarget(null);
    toast("Event deleted", {
      action: { label: "Undo", onClick: () => save(event) },
    });
  };

  return (
    <Sheet>
      <PlannerToolbar
        range={range}
        view={view}
        eventCount={visible.length}
        onPrevious={() => controller.prev()}
        onNext={() => controller.next()}
        onToday={() => controller.gotoDate(sampleNow())}
        onViewChange={(next) => controller.changeView(next)}
        onAdd={() =>
          setTarget(morningOf(view === "dayGridMonth" ? sampleNow() : date))
        }
      />
      <div className="flex">
        <div className="min-w-0 flex-1">
          {/* FullCalendar reads the clock, so it cannot be prerendered. */}
          <Suspense fallback={<div className="h-176" />}>
            <Calendar
              controller={controller}
              initialView={INITIAL_VIEW}
              events={events}
              onOpen={open}
              onPick={(start, end, wholeDay) =>
                setTarget(
                  wholeDay
                    ? morningOf(start)
                    : { start: toLocalIso(start), end: toLocalIso(end) },
                )
              }
              onReschedule={reschedule}
              onDatesChange={(nextView, nextDate) => {
                setView(nextView);
                setDate(nextDate);
              }}
            />
          </Suspense>
        </div>
        {view === "timeGridDay" && (
          <DayAside
            date={date}
            events={visible}
            onDateChange={(isoDate) => controller.gotoDate(isoDate)}
            onOpen={open}
          />
        )}
      </div>
      <EventDialog
        target={target}
        onClose={() => setTarget(null)}
        onSave={saveEvent}
        onDelete={deleteEvent}
      />
    </Sheet>
  );
}
