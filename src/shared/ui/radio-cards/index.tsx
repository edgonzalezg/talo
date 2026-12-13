"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

interface RadioCardsProps<Value extends string> {
  label: string;
  value: Value;
  onValueChange: (value: Value) => void;
  options: readonly { value: Value; label: string; description?: ReactNode }[];
  className?: string;
}

/** One choice of a few, each with room to explain itself. */
export function RadioCards<Value extends string>({
  label,
  value,
  onValueChange,
  options,
  className,
}: RadioCardsProps<Value>) {
  return (
    <RadioGroup
      aria-label={label}
      value={value}
      onValueChange={(next) => onValueChange(next as Value)}
      className={cn("grid gap-2", className)}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer gap-3 rounded-md border border-line-control p-3 text-sm transition-colors duration-150 hover:bg-hover has-data-checked:border-accent-mark has-data-checked:bg-accent-soft"
        >
          <Radio.Root
            value={option.value}
            className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-line-control bg-surface data-checked:border-accent data-checked:bg-accent"
          >
            <Radio.Indicator className="size-1.5 animate-appear rounded-full bg-on-accent" />
          </Radio.Root>
          <span className="min-w-0">
            <span className="block font-medium">{option.label}</span>
            {option.description && (
              <span className="block text-ink-subtle">{option.description}</span>
            )}
          </span>
        </label>
      ))}
    </RadioGroup>
  );
}
