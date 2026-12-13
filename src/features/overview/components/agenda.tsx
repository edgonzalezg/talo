import type { AgendaItem } from "../data";

/** Remaining events of the day, in order. */
export function Agenda({ items }: { items: readonly AgendaItem[] }) {
  return (
    <ol className="stagger flex flex-col">
      {items.map((item) => (
        <li
          key={item.id}
          className="grid grid-cols-[3.5rem_1fr] gap-x-3 border-t border-line-faint py-3 text-sm first:border-t-0 first:pt-0"
        >
          <time className="text-ink-subtle tabular-nums">{item.time}</time>
          <div className="min-w-0">
            <p className="font-medium">{item.title}</p>
            <p className="text-ink-subtle">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
