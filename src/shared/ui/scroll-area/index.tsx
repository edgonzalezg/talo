"use client";

import type { PartialOptions } from "overlayscrollbars";
import { useOverlayScrollbars } from "overlayscrollbars-react";
import { type ComponentProps, useEffect, useRef } from "react";
import { cn } from "@/shared/lib/cn";

const options: PartialOptions = {
  scrollbars: {
    theme: "os-theme-app",
    autoHide: "move",
    autoHideDelay: 700,
    autoHideSuspend: false,
    clickScroll: true,
  },
};

/** Replaces the window scrollbar with one that floats over the page. */
export function PageScrollbar() {
  const [initialize] = useOverlayScrollbars({ options, defer: true });

  useEffect(() => {
    initialize({
      target: document.body,
      cancel: { nativeScrollbarsOverlaid: false, body: false },
    });
  }, [initialize]);

  return null;
}

const axisOptions = {
  x: { ...options, overflow: { y: "hidden" } },
  y: { ...options, overflow: { x: "hidden" } },
  both: options,
} satisfies Record<string, PartialOptions>;

interface ScrollAreaProps extends Omit<ComponentProps<"div">, "ref"> {
  /** Directions that scroll; the other one is clipped. */
  axis?: keyof typeof axisOptions;
  /** Receives the element that scrolls. */
  viewportRef?: (element: HTMLDivElement | null) => void;
}

/** Region with its own scroll; the scrollbar floats over the content. */
export function ScrollArea({
  axis = "both",
  viewportRef,
  className,
  ...props
}: ScrollAreaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [initialize] = useOverlayScrollbars({
    options: axisOptions[axis],
    defer: true,
  });

  useEffect(() => {
    const target = ref.current;
    if (target) initialize({ target, elements: { viewport: target } });
  }, [initialize]);

  useEffect(() => {
    viewportRef?.(ref.current);
    return () => viewportRef?.(null);
  }, [viewportRef]);

  return (
    <div
      ref={ref}
      data-overlayscrollbars-initialize=""
      className={cn("relative overflow-auto scroll-smooth", className)}
      {...props}
    />
  );
}
