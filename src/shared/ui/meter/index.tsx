"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

interface MeterProps {
  label: ReactNode;
  value: number;
  max: number;
  /** Readable form of the value, such as `62 of 100 GB`. */
  valueText: string;
  /** Set when reaching the maximum is good, so the end does not warn. */
  target?: boolean;
}

/** Shows how much of a known limit is used; warns above 90%. */
export function Meter({ label, value, max, valueText, target }: MeterProps) {
  const nearLimit = !target && value / max >= 0.9;

  return (
    <BaseMeter.Root
      value={value}
      max={max}
      getAriaValueText={() => valueText}
      className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm"
    >
      <BaseMeter.Label className="text-ink-muted">{label}</BaseMeter.Label>
      <span className={cn("tabular-nums", nearLimit && "text-warning-ink")}>
        {valueText}
      </span>
      <BaseMeter.Track className="col-span-2 h-1 overflow-hidden bg-active">
        <BaseMeter.Indicator
          className={cn(
            "origin-left animate-fill transition-[width] duration-500 ease-out",
            nearLimit ? "bg-warning" : "bg-accent-mark",
          )}
        />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}
