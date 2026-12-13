"use client";

import { formatDate, formatMoney } from "@/shared/lib/format";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { getTotal } from "../model/invoice";
import type { Invoice } from "../model/types";

/** Invoice as the customer reads it. */
export function InvoicePaper({ invoice }: { invoice: Invoice }) {
  const { name, billingEmail } = useTenant();

  return (
    <article
      aria-label={`Invoice ${invoice.id}`}
      className="@container mx-auto w-full max-w-2xl border border-line bg-surface p-6 text-sm shadow-control sm:p-10"
    >
      <header className="flex items-start justify-between gap-6">
        <div>
          <p className="font-display text-2xl font-title tracking-title">
            Invoice
          </p>
          <p className="mt-1 text-ink-subtle tabular-nums">{invoice.id}</p>
        </div>
        <address className="text-end text-ink-subtle not-italic">
          <span className="block font-medium text-ink">{name}</span>
          {billingEmail}
        </address>
      </header>
      <dl className="mt-10 grid gap-6 @md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="min-w-0">
          <dt className="text-xs text-ink-subtle">Billed to</dt>
          <dd className="mt-1 font-medium">{invoice.customer}</dd>
          <dd className="truncate text-ink-subtle">{invoice.email}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-subtle">Issued</dt>
          <dd className="mt-1 tabular-nums">{formatDate(invoice.issued)}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-subtle">Due</dt>
          <dd className="mt-1 tabular-nums">{formatDate(invoice.due)}</dd>
        </div>
      </dl>
      <table className="mt-10 w-full tabular-nums">
        <caption className="sr-only">Lines of the invoice</caption>
        <thead>
          <tr className="border-b border-ink text-xs text-ink-subtle [&>th]:pb-2 [&>th]:font-medium">
            <th scope="col" className="text-start">
              Description
            </th>
            <th scope="col" className="ps-3 text-end">
              Qty
            </th>
            <th scope="col" className="hidden ps-3 text-end @md:table-cell">
              Rate
            </th>
            <th scope="col" className="ps-3 text-end">
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, index) => (
            <tr key={index} className="border-b border-line [&>td]:py-3">
              <td>{item.description}</td>
              <td className="ps-3 text-end">{item.quantity}</td>
              <td className="hidden ps-3 text-end @md:table-cell">
                {formatMoney(item.rate)}
              </td>
              <td className="ps-3 text-end">
                {formatMoney(item.quantity * item.rate)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-5 flex items-baseline justify-between">
        <span>Total due</span>
        <span className="font-display text-2xl font-title tracking-title">
          {formatMoney(getTotal(invoice.items))}
        </span>
      </p>
      {invoice.notes && (
        <p className="mt-10 max-w-prose text-pretty text-ink-subtle">
          {invoice.notes}
        </p>
      )}
    </article>
  );
}
