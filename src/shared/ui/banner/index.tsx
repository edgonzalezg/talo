"use client";

import { XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "../icon-button";
import type { StatusTone } from "../status";

const toneStyles: Record<StatusTone, string> = {
  neutral: "bg-sunken text-ink border-line",
  accent: "bg-accent-soft text-ink border-accent-line",
  success: "bg-sunken text-ink border-line",
  warning: "bg-sunken text-ink border-line",
  danger: "bg-danger-soft text-ink border-danger",
};

const markStyles: Record<StatusTone, string> = {
  neutral: "border border-ink-subtle",
  accent: "bg-accent-mark",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

interface BannerProps {
  tone?: StatusTone;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

/** Inline notice strip for workspace state, permissions or warnings. */
export function Banner({
  tone = "neutral",
  title,
  description,
  action,
  onDismiss,
  className,
}: BannerProps) {
  return (
    <div
      role={tone === "danger" || tone === "warning" ? "alert" : "status"}
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 text-sm",
        toneStyles[tone],
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span
          aria-hidden
          className={cn("mt-1.5 size-2 shrink-0", markStyles[tone])}
        />
        <div className="min-w-0">
          <p className="font-medium text-ink">{title}</p>
          {description && (
            <p className="mt-0.5 text-ink-muted">{description}</p>
          )}
        </div>
      </div>
      {(action || onDismiss) && (
        <div className="flex shrink-0 items-center gap-2">
          {action}
          {onDismiss && (
            <IconButton label="Dismiss notice" size="icon-sm" onClick={onDismiss}>
              <XIcon size={14} aria-hidden />
            </IconButton>
          )}
        </div>
      )}
    </div>
  );
}
