import type { ReactNode } from "react";

/** Name over a marker, shown while its `group` is hovered or focused. */
export function MarkerLabel({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute bottom-full mb-1 translate-y-1 rounded-md border border-line bg-raised px-2 py-1 font-sans text-xs font-medium whitespace-nowrap text-ink opacity-0 shadow-raised transition-[opacity,translate] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}
