import { cn } from "@/shared/lib/cn";

/** Talo emblem: pitched Nordic T-monolith paired with a nested architectural wing. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-avatar bg-accent-soft text-accent-mark",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-6 overflow-visible"
      >
        <path
          d="M11.45 4.25C11.8 4.1 12.2 4.1 12.55 4.25L20.15 7.45C20.67 7.67 21 8.18 21 8.74V9.45C21 10.14 20.44 10.7 19.75 10.7H14.6C13.22 10.7 12.1 11.82 12.1 13.2V18.65C12.1 19.34 11.54 19.9 10.85 19.9H8.35C7.66 19.9 7.1 19.34 7.1 18.65V13.2C7.1 11.82 5.98 10.7 4.6 10.7H4.25C3.56 10.7 3 10.14 3 9.45V8.74C3 8.18 3.33 7.67 3.85 7.45L11.45 4.25Z"
          fill="currentColor"
          className="transition-transform duration-300 ease-out group-hover/brand:-translate-y-0.5"
        />
        <path
          d="M14.65 11.9H19.9C20.9 11.9 21.38 13.13 20.52 13.53L14.95 16.05C14.12 16.43 13.3 15.82 13.3 14.9V13.25C13.3 12.5 13.9 11.9 14.65 11.9Z"
          fill="currentColor"
          opacity="0.45"
          className="transition-transform duration-300 ease-out group-hover/brand:translate-x-0.5"
        />
      </svg>
    </span>
  );
}

/** Full product lockup pairing the Talo mark with its wordmark. */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "group/brand inline-flex items-center gap-3 font-display text-lg font-title tracking-title text-ink",
        className,
      )}
    >
      <BrandMark />
      <span>Talo</span>
    </span>
  );
}
