import { Status, type StatusTone } from "@/shared/ui/status";
import { getDaysLate, getStatus } from "../model/invoice";
import type { Invoice, InvoiceStatus as StatusId } from "../model/types";

const tones: Record<StatusId, StatusTone> = {
  draft: "neutral",
  sent: "accent",
  paid: "success",
  late: "danger",
};

const labels: Record<Exclude<StatusId, "late">, string> = {
  draft: "Draft",
  sent: "Sent",
  paid: "Paid",
};

/** Status of an invoice; late ones say for how long. */
export function InvoiceStatus({ invoice }: { invoice: Invoice }) {
  const status = getStatus(invoice);
  const days = getDaysLate(invoice);

  return (
    <Status tone={tones[status]}>
      {status === "late"
        ? `${days} ${days === 1 ? "day" : "days"} late`
        : labels[status]}
    </Status>
  );
}
