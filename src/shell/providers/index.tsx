"use client";

import type { ReactNode } from "react";
import { I18nProvider } from "react-aria-components";
import { MotionProvider } from "@/shared/ui/motion";
import { PageScrollbar } from "@/shared/ui/scroll-area";
import { Toaster } from "@/shared/ui/toaster";
import { TooltipProvider } from "@/shared/ui/tooltip";

/** Language, motion, tooltips, messages and scrollbar, for every page. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <I18nProvider locale="en-US">
      <MotionProvider>
        <TooltipProvider>
          <PageScrollbar />
          {children}
          <Toaster />
        </TooltipProvider>
      </MotionProvider>
    </I18nProvider>
  );
}
