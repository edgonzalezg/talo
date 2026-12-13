"use client";

import { PreviewCard } from "@base-ui/react/preview-card";
import type { ReactElement, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

interface HoverCardProps {
  /** Link or trigger element that opens the preview on hover or focus. */
  trigger: ReactElement;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  className?: string;
}

/** Small preview panel that opens on hover or focus over a reference. */
export function HoverCard({
  trigger,
  children,
  side = "bottom",
  align = "start",
  className,
}: HoverCardProps) {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger delay={240} closeDelay={120} render={trigger} />
      <PreviewCard.Portal>
        <PreviewCard.Positioner
          side={side}
          align={align}
          sideOffset={6}
          collisionPadding={8}
          className="z-50"
        >
          <PreviewCard.Popup
            className={cn(
              "popup w-72 max-w-(--available-width) rounded-lg border border-line bg-raised p-4 text-sm text-ink shadow-raised outline-none",
              className,
            )}
          >
            {children}
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
