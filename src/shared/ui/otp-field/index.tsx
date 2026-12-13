"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { cn } from "@/shared/lib/cn";
import { controlStyles } from "../field";

interface OtpFieldProps {
  id: string;
  length?: number;
  value: string;
  onValueChange: (value: string) => void;
  /** Runs when the last digit is in. */
  onComplete?: (value: string) => void;
  /** Id of the text that explains the code. */
  describedBy?: string;
  invalid?: boolean;
}

/** One box per digit of a code; a pasted code fills them all. */
export function OtpField({
  id,
  length = 6,
  value,
  onValueChange,
  onComplete,
  describedBy,
  invalid,
}: OtpFieldProps) {
  return (
    <OTPField.Root
      id={id}
      length={length}
      value={value}
      onValueChange={onValueChange}
      onValueComplete={onComplete}
      aria-describedby={describedBy}
      className="flex gap-2"
    >
      {Array.from({ length }, (_, index) => (
        <OTPField.Input
          key={index}
          aria-label={index > 0 ? `Digit ${index + 1} of ${length}` : undefined}
          aria-invalid={invalid || undefined}
          className={cn(
            controlStyles,
            "h-12 min-w-0 flex-1 px-0 text-center text-lg font-medium tabular-nums focus:border-accent-mark",
          )}
        />
      ))}
    </OTPField.Root>
  );
}
