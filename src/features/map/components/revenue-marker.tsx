import type { Customer } from "@/shared/customers/types";
import { formatMoney } from "@/shared/lib/format";
import { MarkerLabel } from "./marker-label";

const MAX_SIZE = 72;
const MIN_SIZE = 14;

interface RevenueMarkerProps {
  customer: Customer;
  /** Revenue against the largest company, from 0 to 1. */
  share: number;
  selected: boolean;
  onSelect: () => void;
}

/** Circle whose area shows how much a company pays per year. */
export function RevenueMarker({
  customer,
  share,
  selected,
  onSelect,
}: RevenueMarkerProps) {
  const size = Math.max(MIN_SIZE, Math.sqrt(share) * MAX_SIZE);
  const amount = formatMoney(customer.revenue);
  return (
    <button
      type="button"
      aria-label={`${customer.name}, ${amount} per year`}
      aria-pressed={selected}
      onClick={onSelect}
      style={{ width: size, height: size }}
      className="group relative flex animate-appear items-center justify-center rounded-full border border-accent-mark bg-accent-mark/25 transition-colors duration-200 hover:bg-accent-mark/40 aria-pressed:bg-accent-mark/50"
    >
      {!selected && (
        <MarkerLabel>
          {customer.name} <span className="text-ink-subtle">{amount}</span>
        </MarkerLabel>
      )}
    </button>
  );
}
