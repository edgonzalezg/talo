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
        <span className="size-3.5 bg-accent [clip-path:polygon(0_0,62%_0,100%_38%,100%_100%,0_100%)]" />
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
