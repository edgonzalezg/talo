import type { CalendarOptions } from "@fullcalendar/react";
import { cn } from "@/shared/lib/cn";
import type { EventKind } from "../model/types";

const kindStyles: Record<EventKind, string> = {
  meeting: "border-accent-line bg-accent-soft text-accent-ink",
  focus: "border-line bg-sunken text-ink-muted",
  deadline: "border-line-control bg-surface font-medium text-ink",
};

/** Class names that draw FullCalendar with the tokens of the active theme. */
export const calendarTheme: CalendarOptions = {
  viewClass: "border-line",
  tableHeaderClass: "bg-surface",
  dayHeaderRowClass: "border-line",
  dayHeaderDividerClass: "border-b border-line",
  dayHeaderClass: "border border-line justify-center",
  dayHeaderInnerClass: (info) =>
    cn(
      "px-2 py-2.5 text-xs font-medium text-ink-subtle",
      info.isToday && "text-accent-ink",
    ),
  dayRowClass: "border border-line",
  dayCellClass: (info) =>
    cn("border border-line", info.isOther && "bg-sunken"),
  dayCellTopClass: "flex px-1.5 pt-1.5 pb-1",
  dayCellTopInnerClass: (info) =>
    cn(
      "flex h-6 min-w-6 items-center justify-center rounded-sm px-1 text-xs font-semibold tabular-nums",
      info.isOther && "font-normal text-ink-subtle",
      info.isToday && "bg-accent text-on-accent",
    ),
  blockEventClass: (info) =>
    cn(
      "cursor-pointer border transition-colors duration-150 hover:border-accent-mark",
      kindStyles[info.event.extendedProps.kind as EventKind],
      info.isDragging && "shadow-raised",
    ),
  blockEventTimeClass: "shrink-0 whitespace-nowrap tabular-nums",
  blockEventTitleClass: "min-w-0 truncate",
  rowEventClass: "mx-1 mb-1 rounded-sm",
  rowEventInnerClass: (info) =>
    cn(
      "flex h-6 flex-row-reverse items-center justify-between gap-2 text-xs",
      info.isNarrow ? "px-1" : "px-2",
    ),
  rowEventTimeClass: (info) => cn(info.isNarrow && "hidden"),
  columnEventClass: "mx-0.5 rounded-sm",
  columnEventInnerClass: (info) =>
    cn(
      "flex gap-x-2 overflow-hidden px-2 text-xs leading-4",
      info.isShort
        ? "flex-row-reverse items-center justify-end py-0.5"
        : "flex-col-reverse justify-end py-1.5",
    ),
  moreLinkInnerClass: "px-3 pb-1.5 text-xs text-ink-subtle hover:text-ink",
  popoverClass:
    "z-30 min-w-56 rounded-md border border-line bg-raised pb-2 shadow-raised",
  popoverCloseClass: "absolute end-2 top-2 rounded-sm p-1 hover:bg-hover",
  dayLaneClass: "border border-line",
  slotLaneClass: (info) =>
    cn("border border-line-faint", info.isMinor && "border-dotted"),
  slotHeaderInnerClass: "px-3 py-1 text-xs text-ink-subtle tabular-nums",
  slotHeaderDividerClass: "border-e border-line",
  highlightClass: "bg-accent-soft",
  nowIndicatorLineClass: "border-t border-accent-mark",
  nowIndicatorDotClass: "-m-1.5 size-3 rounded-full bg-accent-mark",
};
