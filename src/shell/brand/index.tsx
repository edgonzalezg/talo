import { cn } from "@/shared/lib/cn";

/** Product mark: a sheet whose folded corner opens on hover. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-avatar bg-accent-soft",
        className,
      )}
    >
      <span className="size-4.5 bg-accent-mark transition-[clip-path,rotate] duration-300 ease-out [clip-path:polygon(0_0,62%_0,100%_38%,100%_100%,0_100%)] group-hover/brand:rotate-90 group-hover/brand:[clip-path:polygon(0_0,50%_0,100%_50%,100%_100%,0_100%)]" />
    </span>
  );
}
