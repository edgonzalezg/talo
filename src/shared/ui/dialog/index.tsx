"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "../icon-button";
import { ScrollArea } from "../scroll-area";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Modal panel for a short, focused task. */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}: DialogProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-40 bg-overlay transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <BaseDialog.Viewport className="fixed inset-0 z-40">
          <ScrollArea axis="y" className="grid h-full place-items-center p-4">
            <BaseDialog.Popup
              className={cn(
                "relative w-full max-w-lg rounded-lg border border-line bg-raised p-6 shadow-dialog transition-[opacity,scale,translate] duration-260 ease-out outline-none data-ending-style:translate-y-1 data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:translate-y-4 data-starting-style:scale-[0.95] data-starting-style:opacity-0",
                className,
              )}
            >
              <header className="mb-5 pe-10">
                <BaseDialog.Title className="text-lg leading-6">
                  {title}
                </BaseDialog.Title>
                {description && (
                  <BaseDialog.Description className="mt-1 text-sm text-pretty text-ink-subtle">
                    {description}
                  </BaseDialog.Description>
                )}
              </header>
              {children}
              <BaseDialog.Close
                render={
                  <IconButton
                    label="Close"
                    size="icon-sm"
                    className="absolute end-4 top-4"
                  />
                }
              >
                <XIcon size={16} />
              </BaseDialog.Close>
            </BaseDialog.Popup>
          </ScrollArea>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/** Row of actions that closes a dialog, aligned to the end. */
export function DialogActions({ children }: { children: ReactNode }) {
  return <div className="mt-6 flex justify-end gap-2">{children}</div>;
}
