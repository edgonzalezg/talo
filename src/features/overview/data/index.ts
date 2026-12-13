import type { TenantId } from "@/shared/tenancy/tenants";

/** One line of the monthly ledger. */
export interface Metric {
  id: string;
  label: string;
  format: "money" | "number" | "percent";
  current: number;
  previous: number;
  /** Twelve weekly values, oldest first. */
  trend: readonly number[];
  /** True when a lower number is the good direction. */
  lowerIsBetter?: boolean;
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  detail: string;
}

export interface AttentionItem {
  id: string;
  title: string;
  detail: string;
  href: string;
  action: string;
}

/** Everything the overview of a workspace shows. */
interface Brief {
  attention: readonly AttentionItem[];
  metrics: readonly Metric[];
  /** Twelve weekly totals, oldest first. */
  revenue: readonly number[];
  agenda: readonly AgendaItem[];
}

const weeks = ["Sep 28", "Oct 5", "Oct 12", "Oct 19", "Oct 26", "Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30", "Dec 7", "Dec 14"];

/** Pairs each weekly total with the label of its week. */
export function getRevenueByWeek({ revenue }: Brief) {
  return revenue.map((value, index) => ({ week: weeks[index], revenue: value }));
}

export const briefs: Record<TenantId, Brief> = {
  northfold: {
    attention: [
      { id: "n1", title: "Invoice NF-2041 is 12 days late", detail: "Calder Freight owes $8,640.00", href: "/invoices", action: "Review invoice" },
      { id: "n2", title: "Storage is at 91%", detail: "About three weeks left at the current pace", href: "/billing", action: "See usage" },
      { id: "n3", title: "Two cards wait for your review", detail: "Both block the winter release", href: "/board", action: "Open board" },
    ],
    metrics: [
      { id: "revenue", label: "Recurring revenue", format: "money", current: 84210, previous: 79640, trend: [71, 72, 72, 74, 75, 75, 77, 78, 80, 81, 83, 84] },
      { id: "collected", label: "Collected from invoices", format: "money", current: 61480, previous: 66920, trend: [58, 64, 61, 69, 66, 70, 67, 64, 66, 60, 63, 61] },
      { id: "customers", label: "Paying customers", format: "number", current: 1284, previous: 1241, trend: [1180, 1186, 1194, 1201, 1210, 1214, 1226, 1235, 1241, 1258, 1270, 1284] },
      { id: "activation", label: "Trials that became paid", format: "percent", current: 0.238, previous: 0.221, trend: [19, 20, 22, 21, 20, 22, 21, 23, 22, 23, 24, 24] },
      { id: "churn", label: "Customers lost", format: "percent", current: 0.019, previous: 0.016, trend: [15, 14, 16, 15, 17, 16, 15, 16, 16, 18, 18, 19], lowerIsBetter: true },
    ],
    revenue: [71400, 72050, 72380, 74100, 75260, 75010, 77340, 78420, 79640, 81390, 83120, 84210],
    agenda: [
      { id: "a1", time: "11:00", title: "Winter release review", detail: "Idris, Paloma, Teodor" },
      { id: "a2", time: "13:30", title: "Harbour & Pine renewal call", detail: "Rafael" },
      { id: "a3", time: "15:00", title: "Budget draft", detail: "Focus time" },
      { id: "a4", time: "16:30", title: "Support handover", detail: "Owen, Aiko" },
    ],
  },
  "harbour-pine": {
    attention: [
      { id: "n1", title: "Invoice HP-3108 is 6 days late", detail: "Alder Hotels owes $23,400.00", href: "/invoices", action: "Review invoice" },
      { id: "n2", title: "The chair prototype is urgent", detail: "Review on Wednesday with Greta and Tomas", href: "/board", action: "Open board" },
    ],
    metrics: [
      { id: "revenue", label: "Orders this month", format: "money", current: 212800, previous: 198300, trend: [160, 168, 171, 180, 176, 184, 190, 188, 198, 203, 209, 213] },
      { id: "collected", label: "Collected from invoices", format: "money", current: 174900, previous: 169200, trend: [150, 158, 149, 161, 166, 160, 169, 171, 169, 170, 173, 175] },
      { id: "customers", label: "Pieces delivered", format: "number", current: 468, previous: 431, trend: [380, 392, 401, 396, 410, 418, 415, 426, 431, 444, 459, 468] },
      { id: "churn", label: "Orders returned", format: "percent", current: 0.012, previous: 0.017, trend: [21, 20, 19, 20, 18, 18, 17, 18, 17, 15, 13, 12], lowerIsBetter: true },
    ],
    revenue: [160200, 168400, 171100, 180300, 176000, 184200, 190400, 188100, 198300, 203500, 209100, 212800],
    agenda: [
      { id: "a1", time: "13:30", title: "Northfold renewal call", detail: "Greta" },
    ],
  },
  lumen: {
    attention: [
      { id: "n1", title: "The Osprey portraits wait for you", detail: "Hana finished the retouching this morning", href: "/board", action: "Open board" },
    ],
    metrics: [
      { id: "revenue", label: "Booked this month", format: "money", current: 14600, previous: 11850, trend: [7, 8, 8, 9, 11, 10, 11, 12, 12, 13, 14, 15] },
      { id: "collected", label: "Collected from invoices", format: "money", current: 9300, previous: 10100, trend: [6, 7, 9, 8, 10, 9, 11, 10, 10, 8, 9, 9] },
      { id: "customers", label: "Active clients", format: "number", current: 17, previous: 15, trend: [11, 11, 12, 12, 13, 13, 14, 15, 15, 16, 16, 17] },
    ],
    revenue: [7200, 7900, 8300, 9100, 10800, 10400, 11200, 11700, 11850, 13100, 14200, 14600],
    agenda: [{ id: "a1", time: "14:00", title: "Retouching", detail: "Hana" }],
  },
};
