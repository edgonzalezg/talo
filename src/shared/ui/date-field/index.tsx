"use client";

import { parseDate, parseTime } from "@internationalized/date";
import { CalendarBlankIcon, ClockIcon } from "@phosphor-icons/react";
import { type ReactNode, useRef, useState } from "react";
import {
  DateField as AriaDateField,
  DateInput,
  DateSegment,
  TimeField as AriaTimeField,
} from "react-aria-components";
import { cn } from "@/shared/lib/cn";
import { controlStyles, useFieldLink } from "../field";
import { IconButton } from "../icon-button";
import { MonthCalendar } from "../month-calendar";
import { Popover } from "../popover";
import { TimeList } from "../time-list";

/** Editable parts of a date or a time, such as month, day and year. */
function Segments() {
  return (
    <DateInput
      className={cn(
        controlStyles,
        "flex h-control items-center pe-10 data-focus-within:border-accent-mark",
      )}
    >
      {(segment) => (
        <DateSegment
          segment={segment}
          className="rounded-xs px-0.5 tabular-nums caret-transparent transition-colors duration-100 outline-none data-focused:bg-accent data-focused:text-on-accent data-placeholder:text-ink-subtle data-[type=literal]:px-0 data-[type=literal]:text-ink-subtle"
        />
      )}
    </DateInput>
  );
}

interface PickerProps {
  /** Typed control that the picker sits on. */
  children: ReactNode;
  label: string;
  icon: ReactNode;
  popupClassName?: string;
  /** Content of the popup; call `close` after a choice. */
  renderPopup: (close: () => void) => ReactNode;
}

/** Puts a button at the end of a typed control that opens a list of choices. */
function Picker({
  children,
  label,
  icon,
  popupClassName,
  renderPopup,
}: PickerProps) {
  const anchor = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <div ref={anchor} className="relative">
      {children}
      <Popover
        open={open}
        onOpenChange={setOpen}
        anchor={anchor}
        align="start"
        label={label}
        className={popupClassName}
        trigger={
          <IconButton
            label={label}
            size="icon-sm"
            className="absolute inset-y-0 end-1 my-auto data-popup-open:bg-hover"
          >
            {icon}
          </IconButton>
        }
      >
        {renderPopup(() => setOpen(false))}
      </Popover>
    </div>
  );
}

interface SegmentedFieldProps {
  value: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
}

/** Date typed part by part or picked from a month. Use it inside a `Field`. */
export function DateField({
  value,
  onValueChange,
  onBlur,
}: SegmentedFieldProps) {
  const link = useFieldLink();

  return (
    <Picker
      label="Open calendar"
      icon={<CalendarBlankIcon size={16} />}
      renderPopup={(close) => (
        <MonthCalendar
          label="Pick a day"
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            close();
          }}
        />
      )}
    >
      <AriaDateField
        {...link}
        value={value ? parseDate(value) : null}
        onChange={(next) => onValueChange(next?.toString() ?? "")}
        onBlur={onBlur}
      >
        <Segments />
      </AriaDateField>
    </Picker>
  );
}

/** Time of day as `HH:mm`, typed or picked from a list. Use it inside a `Field`. */
export function TimeField({
  value,
  onValueChange,
  onBlur,
}: SegmentedFieldProps) {
  const link = useFieldLink();

  return (
    <Picker
      label="Open times"
      icon={<ClockIcon size={16} />}
      popupClassName="w-40"
      renderPopup={(close) => (
        <TimeList
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            close();
          }}
        />
      )}
    >
      <AriaTimeField
        {...link}
        value={value ? parseTime(value) : null}
        onChange={(next) => onValueChange(next?.toString().slice(0, 5) ?? "")}
        onBlur={onBlur}
      >
        <Segments />
      </AriaTimeField>
    </Picker>
  );
}
