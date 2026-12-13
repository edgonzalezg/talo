"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "../icon-button";
import { ScrollArea } from "../scroll-area";

interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  side?: "left" | "right";
  /** Keeps the title for assistive technology only. */
  hideHeader?: boolean;
  className?: string;
}

/** Side panel for details that keep the page behind in context. */
export function Drawer({
  open,
  onOpenChange,
  title,
  children,
  side = "right",
  hideHeader,
  className,
}: DrawerProps) {
  const isLeft = side === "left";

  return (
    <BaseDrawer.Root
      open={open}
      onOpenChange={onOpenChange}
      swipeDirection={side}
    >
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className="fixed inset-0 z-40 bg-overlay opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-300 ease-drawer data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0" />
        <BaseDrawer.Viewport
          className={cn(
            "fixed inset-0 z-40 flex items-stretch overflow-hidden p-inset",
            isLeft ? "justify-start" : "justify-end",
          )}
        >
          <BaseDrawer.Popup
            className={cn(
              "h-full w-full max-w-md translate-x-(--drawer-swipe-movement-x) touch-auto overflow-hidden rounded-frame border border-line bg-raised shadow-dialog transition-[translate,opacity] duration-350 ease-drawer outline-none data-swiping:duration-0 data-swiping:select-none motion-reduce:data-ending-style:opacity-0 motion-reduce:data-starting-style:opacity-0",
              isLeft
                ? "data-ending-style:-translate-x-[110%] data-starting-style:-translate-x-[110%]"
                : "data-ending-style:translate-x-[110%] data-starting-style:translate-x-[110%]",
              className,
            )}
          >
            <BaseDrawer.Content className="h-full">
              <ScrollArea
                axis="y"
                className="flex h-full flex-col overscroll-contain"
              >
                <header
                  className={cn(
                    "flex items-center justify-between gap-4 px-6 pt-5",
                    hideHeader && "sr-only",
                  )}
                >
                  <BaseDrawer.Title className="text-lg leading-6">
                    {title}
                  </BaseDrawer.Title>
                  <BaseDrawer.Close
                    render={<IconButton label="Close" size="icon-sm" />}
                  >
                    <XIcon size={16} />
                  </BaseDrawer.Close>
                </header>
                {children}
              </ScrollArea>
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}
