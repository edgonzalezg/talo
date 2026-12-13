"use client";

import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

interface ToolbarProps {
  /** Accessible name describing the controls inside. */
  label: string;
  children: ReactNode;
  className?: string;
}

/** Horizontal strip of related actions with arrow-key roving focus. */
export function Toolbar({ label, children, className }: ToolbarProps) {
  return (
    <BaseToolbar.Root
      aria-label={label}
      className={cn(
        "flex flex-wrap items-center gap-1 border-b border-line bg-sunken px-3 py-1.5",
        className,
      )}
    >
      {children}
    </BaseToolbar.Root>
  );
}

interface ToolbarButtonProps extends Omit<ComponentProps<typeof BaseToolbar.Button>, "className"> {
  active?: boolean;
  className?: string;
}

/** Single icon or text action inside a toolbar. */
export function ToolbarButton({
  active,
  className,
  ...props
}: ToolbarButtonProps) {
  return (
    <BaseToolbar.Button
      aria-pressed={active}
      data-active={active || undefined}
      className={cn(
        "press inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-sm px-2 text-xs font-medium text-ink-muted hover:bg-hover hover:text-ink data-active:bg-active data-active:text-ink disabled:pointer-events-none disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

/** Visual divider between groups of controls in a toolbar. */
export function ToolbarSeparator({ className }: { className?: string }) {
  return (
    <BaseToolbar.Separator
      className={cn("mx-1 h-4 w-px bg-line", className)}
    />
  );
}

/** Logical cluster of toolbar controls. */
export function ToolbarGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <BaseToolbar.Group className={cn("flex items-center gap-0.5", className)}>
      {children}
    </BaseToolbar.Group>
  );
}
