import { formatMoney } from "@/shared/lib/format";
import { PickList } from "@/shared/ui/pick-list";
import { getTotal } from "../model/invoice";
import type { Invoice } from "../model/types";
import { InvoiceStatus } from "./invoice-status";

interface InvoiceListProps {
  invoices: readonly Invoice[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/** Invoices to pick from, with their amount and status. */
export function InvoiceList({
  invoices,
  selectedId,
  onSelect,
}: InvoiceListProps) {
  return (
    <PickList
      label="Invoices"
      items={invoices}
      selectedId={selectedId}
      onSelect={onSelect}
      renderItem={(invoice) => (
        <span className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5">
          <span className="truncate font-medium">{invoice.customer}</span>
          <span className="text-end tabular-nums">
            {formatMoney(getTotal(invoice.items))}
          </span>
          <span className="text-ink-subtle tabular-nums">{invoice.id}</span>
          <span className="text-end">
            <InvoiceStatus invoice={invoice} />
          </span>
        </span>
      )}
    />
  );
}
