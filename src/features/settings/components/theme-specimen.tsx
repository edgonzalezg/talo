import type { ThemeId } from "@/shared/theme/generated/registry";

const rows = [
  ["Harbour & Pine", "$4,200"],
  ["Calder Freight", "$8,640"],
] as const;

/** Miniature page drawn with the tokens of one theme. */
export function ThemeSpecimen({ theme }: { theme: ThemeId }) {
  return (
    <div
      aria-hidden
      data-theme={theme}
      className="flex h-40 gap-[calc(var(--ds-spacing-inset)/1.5)] bg-canvas p-[calc(var(--ds-spacing-inset)/1.5)] font-sans text-ink"
    >
      <div className="panel flex w-12 shrink-0 flex-col gap-2 p-2.5">
        <svg viewBox="0 0 24 24" fill="none" className="size-4 text-accent">
          <path
            d="M11.45 4.25C11.8 4.1 12.2 4.1 12.55 4.25L20.15 7.45C20.67 7.67 21 8.18 21 8.74V9.45C21 10.14 20.44 10.7 19.75 10.7H14.6C13.22 10.7 12.1 11.82 12.1 13.2V18.65C12.1 19.34 11.54 19.9 10.85 19.9H8.35C7.66 19.9 7.1 19.34 7.1 18.65V13.2C7.1 11.82 5.98 10.7 4.6 10.7H4.25C3.56 10.7 3 10.14 3 9.45V8.74C3 8.18 3.33 7.67 3.85 7.45L11.45 4.25Z"
            fill="currentColor"
          />
          <path
            d="M14.65 11.9H19.9C20.9 11.9 21.38 13.13 20.52 13.53L14.95 16.05C14.12 16.43 13.3 15.82 13.3 14.9V13.25C13.3 12.5 13.9 11.9 14.65 11.9Z"
            fill="currentColor"
            opacity="0.45"
          />
        </svg>
        <span className="mt-2 h-1 w-7 bg-ink-subtle" />
        <span className="h-1 w-5 bg-line-control" />
        <span className="h-1 w-6 bg-line-control" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="panel flex h-full flex-col">
          <div className="flex items-center justify-between gap-2 px-3 py-2.5">
            <span className="font-display text-sm font-title tracking-title">
              Invoices
            </span>
            <span className="rounded-md bg-accent px-2 py-1 text-[0.625rem] font-medium text-on-accent shadow-control">
              New
            </span>
          </div>
          {rows.map(([name, amount]) => (
            <div
              key={name}
              className="flex justify-between gap-2 border-t border-line px-3 py-2 text-[0.6875rem]"
            >
              <span className="truncate text-ink-muted">{name}</span>
              <span className="tabular-nums">{amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
