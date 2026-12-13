"use client";

import { Toaster as Sonner } from "sonner";

/** Confirmation messages, styled with the theme tokens. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center gap-4 rounded-md border border-line bg-raised px-4 py-3 text-sm text-ink shadow-raised",
          content: "flex-1",
          description: "text-ink-subtle",
          actionButton: "font-medium text-accent-ink hover:underline",
        },
      }}
    />
  );
}
