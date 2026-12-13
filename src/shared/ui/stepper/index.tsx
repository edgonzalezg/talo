"use client";

import { CheckIcon } from "@phosphor-icons/react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface StepItem {
  id: string;
  label: ReactNode;
  detail?: ReactNode;
}

interface StepperProps {
  steps: readonly StepItem[];
  /** Zero-based index of the current step; steps before it are complete. */
  current: number;
  /** Allows clicking any step when provided. */
  onStepClick?: (index: number) => void;
  className?: string;
}

/** Ordered milestones with hairline dividers and a single accent mark on the active step. */
export function Stepper({
  steps,
  current,
  onStepClick,
  className,
}: StepperProps) {
  return (
    <ol
      aria-label="Progress steps"
      className={cn(
        "grid divide-y divide-line border border-line sm:grid-cols-(--step-cols) sm:divide-x sm:divide-y-0",
        className,
      )}
      style={
        { "--step-cols": `repeat(${steps.length}, minmax(0, 1fr))` } as CSSProperties
      }
    >
      {steps.map((step, index) => {
        const state =
          index < current ? "done" : index === current ? "current" : "upcoming";
        const content = (
          <div className="flex flex-col gap-0.5 px-3.5 py-3">
            <span className="flex items-center gap-2">
              {state === "done" && (
                <CheckIcon
                  size={13}
                  weight="bold"
                  aria-hidden
                  className="shrink-0 text-success-ink"
                />
              )}
              {state === "current" && (
                <span
                  aria-hidden
                  className="size-1.5 shrink-0 bg-accent-mark"
                />
              )}
              {state === "upcoming" && (
                <span
                  aria-hidden
                  className="font-mono text-[11px] tabular-nums text-ink-subtle"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span
                className={cn(
                  "truncate text-sm",
                  state === "current" && "font-medium text-ink",
                  state === "done" && "text-ink-muted",
                  state === "upcoming" && "text-ink-subtle",
                )}
              >
                {step.label}
              </span>
            </span>
            {step.detail && (
              <span className="truncate ps-5 text-xs text-ink-subtle">
                {step.detail}
              </span>
            )}
          </div>
        );

        return (
          <li
            key={step.id}
            aria-current={state === "current" ? "step" : undefined}
            className={cn(
              "relative min-w-0",
              state === "current" && "bg-sunken",
            )}
          >
            {state === "current" && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-accent-mark"
              />
            )}
            {onStepClick ? (
              <button
                type="button"
                onClick={() => onStepClick(index)}
                className="block w-full text-start transition-colors hover:bg-hover"
              >
                {content}
              </button>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ol>
  );
}
