"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { type ReactNode, useId } from "react";
import { cn } from "@/shared/lib/cn";
import { MovingMark } from "../motion";
import { ScrollArea } from "../scroll-area";

interface SegmentedProps<Value extends string> {
  label: string;
  value: Value;
  onValueChange: (value: Value) => void;
  options: readonly { value: Value; label: ReactNode }[];
  className?: string;
}

/** Joined buttons that switch between a few views of the same content. */
export function Segmented<Value extends string>({
  label,
  value,
  onValueChange,
  options,
  className,
}: SegmentedProps<Value>) {
  const markGroup = useId();

  return (
    <ScrollArea
      axis="x"
      className={cn(
        "h-control max-w-full shrink-0 rounded-md border border-line-control bg-surface shadow-control",
        className,
      )}
    >
      <ToggleGroup
        aria-label={label}
        value={[value]}
        onValueChange={([next]) => next && onValueChange(next)}
        className="flex h-full min-w-max gap-0.5 p-0.5"
      >
        {options.map((option) => (
          <Toggle
            key={option.value}
            value={option.value}
            className="relative flex-1 rounded-[calc(var(--ds-radius-md)-3px)] px-3 text-sm font-medium whitespace-nowrap text-ink-subtle transition-colors duration-150 -outline-offset-2 hover:text-ink data-pressed:text-ink"
          >
            {option.value === value && (
              <MovingMark
                group={markGroup}
                className="rounded-[inherit] bg-active"
              />
            )}
            <span className="relative">{option.label}</span>
          </Toggle>
        ))}
      </ToggleGroup>
    </ScrollArea>
  );
}
