import type { Topic } from "@/features/assistant/server/sample-reply";
import { invoicesByTenant } from "@/features/invoices/data";
import {
  getDaysLate,
  getTotal,
  summarize,
} from "@/features/invoices/model/invoice";
import { briefs } from "@/features/overview/data";
import { formatChange, formatMetric } from "@/features/overview/model/metric";
import { formatMoney } from "@/shared/lib/format";
import type { TenantId } from "@/shared/tenancy/tenants";

/** Describes one workspace by topic, from the same data its pages show. */
export function getWorkspaceTopics(tenantId: TenantId): Topic[] {
  const invoices = invoicesByTenant[tenantId];
  const { agenda, attention, metrics } = briefs[tenantId];
  const late = invoices.filter((invoice) => getDaysLate(invoice) > 0);
  const totals = summarize(invoices);

  return [
    {
      id: "invoices",
      keywords: ["invoice", "due", "late", "owe", "unpaid"],
      answer:
        late.length === 0
          ? `No invoice is late. ${formatMoney(totals.open)} is sent and not due yet.`
          : `${late.length} ${late.length === 1 ? "invoice is" : "invoices are"} late, for **${formatMoney(totals.late)}** in total.

| Invoice | Customer | Amount | Late by |
| --- | --- | --- | --- |
${late.map((invoice) => `| ${invoice.id} | ${invoice.customer} | ${formatMoney(getTotal(invoice.items))} | ${getDaysLate(invoice)} days |`).join("\n")}

Another ${formatMoney(totals.open - totals.late)} is sent and not due yet.`,
    },
    {
      id: "numbers",
      keywords: ["number", "month", "revenue", "metric", "churn"],
      answer: `This month against the last one:

${metrics.map((metric) => `- **${metric.label}**: ${formatMetric(metric.current, metric.format)} (${formatChange(metric)})`).join("\n")}`,
    },
    {
      id: "schedule",
      keywords: ["schedule", "today", "meeting", "calendar"],
      answer: `Left on the schedule today:

${agenda.map((item) => `- **${item.time}** ${item.title} (${item.detail})`).join("\n")}`,
    },
    {
      id: "attention",
      keywords: ["attention", "urgent", "review", "pending"],
      answer: `This needs you:

${attention.map((item, index) => `${index + 1}. **${item.title}.** ${item.detail}.`).join("\n")}`,
    },
  ];
}
