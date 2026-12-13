import { cities, type Customer } from "@/shared/customers/types";
import { cn } from "@/shared/lib/cn";
import { MarkerLabel } from "./marker-label";

interface PlaceMarkerProps {
  customer: Customer;
  selected: boolean;
  onSelect: () => void;
}

/** Dot of a company; its name shows on hover and focus. */
export function PlaceMarker({ customer, selected, onSelect }: PlaceMarkerProps) {
  return (
    <button
      type="button"
      aria-label={`${customer.name}, ${cities[customer.city].name}`}
      aria-pressed={selected}
      onClick={onSelect}
      className="group relative flex size-8 items-center justify-center rounded-avatar"
    >
      <span
        className={cn(
          "size-3 rounded-avatar border-2 border-surface bg-accent-mark shadow-raised transition-[scale] duration-200 ease-out group-hover:scale-125",
          customer.stage === "former" && "bg-ink-subtle",
          selected && "scale-150 group-hover:scale-150",
        )}
      />
      {!selected && <MarkerLabel>{customer.name}</MarkerLabel>}
    </button>
  );
}
