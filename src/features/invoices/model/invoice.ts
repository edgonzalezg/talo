import { differenceInCalendarDays, parseISO } from "date-fns";
import { sampleNow } from "@/shared/lib/clock";
import type { Invoice, InvoiceItem, InvoiceStatus } from "./types";

/** Adds the lines of an invoice, rounded to cents. */
export function getTotal(items: readonly InvoiceItem[]) {
  const total = items.reduce(
    (sum, { quantity, rate }) => sum + quantity * rate,
    0,
  );
  return Math.round(total * 100) / 100;
}

/** Counts the days past the due date; zero when it is not late. */
export function getDaysLate(invoice: Invoice, now = sampleNow()) {
  if (invoice.state !== "sent") return 0;
  return Math.max(0, differenceInCalendarDays(now, parseISO(invoice.due)));
}

/** Returns the status to show, with late worked out from the due date. */
export function getStatus(invoice: Invoice, now = sampleNow()): InvoiceStatus {
  return getDaysLate(invoice, now) > 0 ? "late" : invoice.state;
}

/** Adds what customers still owe and how much of it is late. */
export function summarize(invoices: readonly Invoice[], now = sampleNow()) {
  return invoices.reduce(
    (summary, invoice) => {
      if (invoice.state !== "sent") return summary;
      const total = getTotal(invoice.items);
      return {
        open: summary.open + total,
        late: summary.late + (getDaysLate(invoice, now) > 0 ? total : 0),
      };
    },
    { open: 0, late: 0 },
  );
}

/** Returns the next free number, such as `TL-2048`. */
export function nextInvoiceId(prefix: string, invoices: readonly Invoice[]) {
  const numbers = invoices.map(({ id }) => Number(id.split("-")[1]));
  return `${prefix}-${Math.max(2000, ...numbers) + 1}`;
}
