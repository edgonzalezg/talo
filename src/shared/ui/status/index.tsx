import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export type StatusTone =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger";

const marks: Record<StatusTone, string> = {
  neutral: "border border-ink-subtle",
  accent: "bg-accent-mark",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

interface StatusProps {
  tone: StatusTone;
  children: ReactNode;
  className?: string;
}

/** State written as plain text with a small mark, in place of a badge. */
export function Status({ tone, children, className }: StatusProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap text-ink-muted",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 shrink-0", marks[tone])} />
      {children}
    </span>
  );
}
