"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

interface PopoverProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger: ReactElement;
  /** Accessible name of the popup. */
  label: string;
  children: ReactNode;
  align?: "start" | "center" | "end";
  /** Element to line up with, when it is not the trigger. */
  anchor?: ComponentProps<typeof BasePopover.Positioner>["anchor"];
  className?: string;
}

/** Small panel that opens from a control and keeps the page usable. */
export function Popover({
  open,
  onOpenChange,
  trigger,
  label,
  children,
  align = "end",
  anchor,
  className,
}: PopoverProps) {
  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner
          align={align}
          anchor={anchor}
          sideOffset={6}
          collisionPadding={8}
          className="z-50"
        >
          <BasePopover.Popup
            aria-label={label}
            className={cn(
              "popup max-w-(--available-width) overflow-hidden rounded-lg border border-line bg-raised shadow-raised outline-none",
              className,
            )}
          >
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
