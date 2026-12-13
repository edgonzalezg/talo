"use client";

import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import { cn } from "@/shared/lib/cn";
import { controlStyles } from "../field";

const stepStyles =
  "press absolute inset-y-1 flex w-6 items-center justify-center rounded-sm text-ink-subtle hover:bg-hover hover:text-ink data-disabled:opacity-40";

interface NumberFieldProps {
  value: number | null;
  onValueChange: (value: number | null) => void;
  onBlur?: () => void;
  min?: number;
  step?: number;
  format?: Intl.NumberFormatOptions;
  /** Shows buttons that take one step down or up. */
  steppers?: boolean;
  className?: string;
}

/** Number that keeps its format; arrow keys change it by one step. */
export function NumberField({
  value,
  onValueChange,
  onBlur,
  min,
  step = 1,
  format,
  steppers,
  className,
}: NumberFieldProps) {
  return (
    <BaseNumberField.Root
      value={value}
      onValueChange={onValueChange}
      min={min}
      step={step}
      format={format}
      locale="en-US"
    >
      <BaseNumberField.Group className="relative">
        {steppers && (
          <BaseNumberField.Decrement className={cn(stepStyles, "start-1")}>
            <MinusIcon size={12} weight="bold" />
          </BaseNumberField.Decrement>
        )}
        <BaseNumberField.Input
          onBlur={onBlur}
          className={cn(
            controlStyles,
            "h-control tabular-nums",
            steppers ? "px-8 text-center" : "text-end",
            className,
          )}
        />
        {steppers && (
          <BaseNumberField.Increment className={cn(stepStyles, "end-1")}>
            <PlusIcon size={12} weight="bold" />
          </BaseNumberField.Increment>
        )}
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}
