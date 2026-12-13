"use client";

import { parseDate } from "@internationalized/date";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  Heading,
} from "react-aria-components";
import { cn } from "@/shared/lib/cn";

const arrowStyles =
  "press inline-flex size-7 items-center justify-center rounded-md text-ink-muted hover:bg-hover hover:text-ink";

interface MonthCalendarProps {
  label: string;
  /** ISO date, such as `2026-12-14`, or an empty string. */
  value: string;
  onValueChange: (isoDate: string) => void;
  autoFocus?: boolean;
  className?: string;
}

/** Month grid to pick one day. */
export function MonthCalendar({
  label,
  value,
  onValueChange,
  autoFocus,
  className,
}: MonthCalendarProps) {
  return (
    <Calendar
      aria-label={label}
      firstDayOfWeek="mon"
      autoFocus={autoFocus}
      value={value ? parseDate(value) : null}
      onChange={(next) => onValueChange(next.toString())}
      className={cn("p-4", className)}
    >
      <header className="mb-2 flex items-center justify-between">
        <Button slot="previous" className={arrowStyles}>
          <CaretLeftIcon size={14} />
        </Button>
        <Heading className="text-sm" />
        <Button slot="next" className={arrowStyles}>
          <CaretRightIcon size={14} />
        </Button>
      </header>
      <CalendarGrid className="w-full text-center text-xs [&_th]:h-8 [&_th]:font-medium [&_th]:text-ink-subtle">
        {(day) => (
          <CalendarCell
            date={day}
            className="mx-auto flex size-8 cursor-default items-center justify-center rounded-sm tabular-nums transition-[background-color,color,scale] duration-150 ease-out outline-none hover:bg-hover data-focus-visible:outline-2 data-focus-visible:outline-focus data-outside-month:text-ink-subtle data-outside-month:opacity-50 data-pressed:scale-90 data-selected:bg-accent data-selected:text-on-accent"
          />
        )}
      </CalendarGrid>
    </Calendar>
  );
}
