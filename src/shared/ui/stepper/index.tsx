"use client";

import { CheckIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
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

/** Ordered milestones showing completed, active and upcoming stages. */
export function Stepper({
  steps,
  current,
  onStepClick,
  className,
}: StepperProps) {
  return (
    <ol
      aria-label="Progress steps"
      className={cn("grid gap-3 sm:grid-cols-(--step-cols)", className)}
      style={{ "--step-cols": `repeat(${steps.length}, minmax(0, 1fr))` } as React.CSSProperties}
    >
      {steps.map((step, index) => {
        const state =
          index < current ? "done" : index === current ? "current" : "upcoming";
        const content = (
          <>
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-sm text-xs font-medium tabular-nums",
                  state === "done" && "bg-success text-on-accent",
                  state === "current" && "bg-accent text-on-accent",
                  state === "upcoming" &&
                    "border border-line-control bg-surface text-ink-subtle",
                )}
              >
                {state === "done" ? <CheckIcon size={12} weight="bold" /> : index + 1}
              </span>
              <span
                className={cn(
                  "truncate text-sm font-medium",
                  state === "upcoming" ? "text-ink-subtle" : "text-ink",
                )}
              >
                {step.label}
              </span>
            </span>
            {step.detail && (
              <span className="mt-1 block ps-7 text-xs text-ink-subtle">
                {step.detail}
              </span>
            )}
          </>
        );

        return (
          <li
            key={step.id}
            aria-current={state === "current" ? "step" : undefined}
            className={cn(
              "min-w-0 border-t-2 pt-2.5",
              state === "done" && "border-success",
              state === "current" && "border-accent-mark",
              state === "upcoming" && "border-line",
            )}
          >
            {onStepClick ? (
              <button
                type="button"
                onClick={() => onStepClick(index)}
                className="w-full text-start transition-opacity hover:opacity-80"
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
