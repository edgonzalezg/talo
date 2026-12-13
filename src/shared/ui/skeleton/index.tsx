import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** Neutral placeholder block shown while a section is loading. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "animate-pulse rounded-sm bg-active motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
