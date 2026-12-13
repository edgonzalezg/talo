import { format } from "date-fns";

/** Small calendar page with the month over the day. */
export function DateTile({ date }: { date: Date }) {
  return (
    <div
      aria-hidden
      className="w-14 shrink-0 overflow-hidden rounded-md border border-line text-center"
    >
      <p className="flex h-6 items-center justify-center bg-accent text-xs font-semibold text-on-accent uppercase">
        {format(date, "MMM")}
      </p>
      <p className="flex h-8 items-center justify-center text-lg font-bold">
        {format(date, "d")}
      </p>
    </div>
  );
}
