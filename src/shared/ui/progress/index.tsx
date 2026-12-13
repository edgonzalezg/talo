"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type ProgressTone = "neutral" | "accent" | "success" | "warning" | "danger";

const fills: Record<ProgressTone, string> = {
  neutral: "bg-ink-muted",
  accent: "bg-accent-mark",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

interface ProgressProps {
  label: ReactNode;
  value: number;
  max?: number;
  /** Optional readable readout; defaults to the rounded percentage. */
  valueText?: string;
  tone?: ProgressTone;
  className?: string;
}

/** Shows completion of a task or milestone along a restrained hairline track. */
export function Progress({
  label,
  value,
  max = 100,
  valueText,
  tone = "accent",
  className,
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(value, max));
  const percent = max > 0 ? Math.round((clamped / max) * 100) : 0;
  const text = valueText ?? `${percent}%`;

  return (
    <BaseProgress.Root
      value={clamped}
      max={max}
      getAriaValueText={() => text}
      className={cn(
        "grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm",
        className,
      )}
    >
      <BaseProgress.Label className="text-ink-muted">{label}</BaseProgress.Label>
      <span className="tabular-nums text-ink">{text}</span>
      <BaseProgress.Track className="col-span-2 h-1 overflow-hidden bg-active">
        <BaseProgress.Indicator
          className={cn(
            "h-full origin-left animate-fill transition-[width] duration-300 ease-out",
            fills[tone],
          )}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
