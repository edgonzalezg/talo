"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import { type ReactNode, useId } from "react";
import { cn } from "@/shared/lib/cn";

interface SliderProps {
  label: ReactNode;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Formatted text shown beside the label, such as `65%` or `$500`. */
  valueText?: string;
  /** Hides the visible label row while keeping the accessible name. */
  hideHeader?: boolean;
  /** Uses ink by default so repeated sliders stay calm; accent marks a primary control. */
  tone?: "neutral" | "accent";
  disabled?: boolean;
  className?: string;
}

/** Range control built on Base UI with a hairline track and readable readout. */
export function Slider({
  label,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  valueText,
  hideHeader,
  tone = "neutral",
  disabled,
  className,
}: SliderProps) {
  const labelId = useId();
  const display = valueText ?? String(value);

  return (
    <BaseSlider.Root
      value={value}
      onValueChange={(next) =>
        onValueChange(typeof next === "number" ? next : next[0])
      }
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      aria-labelledby={labelId}
      className={cn("grid gap-1.5 text-sm data-disabled:opacity-50", className)}
    >
      <div
        className={cn(
          "flex items-baseline justify-between gap-4",
          hideHeader && "sr-only",
        )}
      >
        <span id={labelId} className="font-medium text-ink-muted">
          {label}
        </span>
        <BaseSlider.Value className="tabular-nums text-ink">
          {() => display}
        </BaseSlider.Value>
      </div>
      <BaseSlider.Control className="group flex h-5 touch-none items-center select-none">
        <BaseSlider.Track className="relative h-1 w-full bg-active">
          <BaseSlider.Indicator
            className={cn(
              "transition-colors duration-150",
              tone === "accent"
                ? "bg-accent-mark"
                : "bg-ink-muted group-hover:bg-ink",
            )}
          />
          <BaseSlider.Thumb
            aria-labelledby={labelId}
            aria-valuetext={display}
            className="size-3.5 rounded-avatar border border-line-control bg-surface shadow-control transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
