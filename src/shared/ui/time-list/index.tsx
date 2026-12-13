"use client";

import { ListBox, ListBoxItem } from "react-aria-components";
import { ScrollArea } from "../scroll-area";

const MINUTES_PER_STEP = 30;

/** Formats minutes after midnight as a 12-hour label, such as `9:30 AM`. */
function formatClock(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, "0");
  return `${hours % 12 || 12}:${rest} ${hours < 12 ? "AM" : "PM"}`;
}

const slots = Array.from({ length: (24 * 60) / MINUTES_PER_STEP }, (_, index) => {
  const minutes = index * MINUTES_PER_STEP;
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  return {
    id: `${hours}:${String(minutes % 60).padStart(2, "0")}`,
    label: formatClock(minutes),
  };
});

interface TimeListProps {
  /** Time as `HH:mm`, or an empty string. */
  value: string;
  onValueChange: (value: string) => void;
}

/** Half hours of the day to pick from; opens on the chosen one. */
export function TimeList({ value, onValueChange }: TimeListProps) {
  return (
    <ScrollArea axis="y" className="h-56">
      <ListBox
        aria-label="Times"
        items={slots}
        autoFocus
        selectionMode="single"
        selectionBehavior="replace"
        selectedKeys={value ? [value] : []}
        onAction={(key) => onValueChange(String(key))}
        className="p-1 outline-none"
      >
        {({ id, label }) => (
          <ListBoxItem
            id={id}
            textValue={label}
            className="flex h-8 cursor-default items-center rounded-sm px-3 text-sm text-ink-muted tabular-nums outline-none select-none data-focused:bg-hover data-focused:text-ink data-hovered:bg-hover data-hovered:text-ink data-selected:font-medium data-selected:text-accent-ink"
          >
            {label}
          </ListBoxItem>
        )}
      </ListBox>
    </ScrollArea>
  );
}
