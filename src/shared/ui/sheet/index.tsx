import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

/** Floating page surface, divided inside by hairlines instead of cards. */
export function Sheet({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("panel min-w-0 overflow-clip", className)} {...props} />
  );
}

interface SheetBarProps {
  title: ReactNode;
  /** Short context next to the title, such as a count or a range. */
  meta?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Top strip of a sheet: what it shows on one side, its controls on the other. */
export function SheetBar({ title, meta, children, className }: SheetBarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line px-5 py-4",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3">
        <h2 className="text-lg leading-6">{title}</h2>
        {meta && <p className="text-sm text-ink-subtle">{meta}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

interface SheetSectionProps extends Omit<ComponentProps<"section">, "title"> {
  title?: ReactNode;
  action?: ReactNode;
}

/** Titled block inside a sheet. */
export function SheetSection({
  title,
  action,
  children,
  className,
  ...props
}: SheetSectionProps) {
  return (
    <section className={cn("min-w-0 p-5", className)} {...props}>
      {title && (
        <header className="mb-4 flex min-h-7 items-center justify-between gap-4">
          <h3 className="text-sm leading-5">{title}</h3>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
