import type { TenantId } from "@/shared/tenancy/tenants";

/** Functional perspective shown on the workspace overview. */
export type OverviewArea = "executive" | "sales" | "operations" | "finance";

export const overviewAreas: readonly { value: OverviewArea; label: string }[] = [
  { value: "executive", label: "Executive" },
  { value: "sales", label: "Sales" },
  { value: "operations", label: "Operations" },
  { value: "finance", label: "Finance" },
];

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
export interface Brief {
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

const areaOverrides: Record<Exclude<OverviewArea, "executive">, Brief> = {
  sales: {
    attention: [
      { id: "s1", title: "Four proposals expire this week", detail: "Combined value $42,600 across EU accounts", href: "/directory", action: "Open directory" },
      { id: "s2", title: "Store checkout conversion dipped 0.6%", detail: "Mobile orders stalled on shipping step", href: "/store", action: "Inspect store" },
    ],
    metrics: [
      { id: "pipeline", label: "Open pipeline", format: "money", current: 196400, previous: 172000, trend: [132, 138, 141, 149, 154, 158, 164, 168, 172, 181, 189, 196] },
      { id: "won", label: "Closed won this month", format: "money", current: 64800, previous: 58200, trend: [41, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 65] },
      { id: "deals", label: "Qualified deals", format: "number", current: 42, previous: 37, trend: [28, 29, 31, 30, 32, 34, 35, 36, 37, 39, 40, 42] },
      { id: "winrate", label: "Win rate", format: "percent", current: 0.314, previous: 0.289, trend: [24, 25, 26, 26, 27, 28, 28, 29, 29, 30, 31, 31] },
    ],
    revenue: [41200, 44100, 46300, 48000, 50100, 52400, 54200, 56000, 58200, 60400, 62100, 64800],
    agenda: [
      { id: "sa1", time: "11:30", title: "Kestrel Maritime demo", detail: "Rafael, Paloma" },
      { id: "sa2", time: "14:00", title: "Q4 renewal forecast", detail: "Rafael, Nadia" },
      { id: "sa3", time: "16:00", title: "Enterprise pricing check", detail: "Maren" },
    ],
  },
  operations: {
    attention: [
      { id: "o1", title: "Two deliveries held at Rotterdam hub", detail: "Customs clearance pending carrier sign-off", href: "/logistics", action: "Track routes" },
      { id: "o2", title: "Three timesheets await approval", detail: "Closes today at 18:00 for payroll export", href: "/timesheet", action: "Review hours" },
    ],
    metrics: [
      { id: "on-time", label: "On-time deliveries", format: "percent", current: 0.964, previous: 0.948, trend: [92, 93, 93, 94, 94, 95, 95, 95, 95, 96, 96, 96] },
      { id: "shipments", label: "Active shipments", format: "number", current: 38, previous: 34, trend: [24, 26, 27, 29, 30, 31, 32, 33, 34, 35, 37, 38] },
      { id: "sla", label: "Support SLA met", format: "percent", current: 0.982, previous: 0.975, trend: [96, 96, 97, 97, 97, 97, 98, 98, 98, 98, 98, 98] },
      { id: "backlog", label: "Open support tickets", format: "number", current: 14, previous: 19, trend: [26, 25, 24, 22, 23, 21, 20, 20, 19, 17, 15, 14], lowerIsBetter: true },
    ],
    revenue: [31200, 32400, 33100, 34000, 35200, 36100, 36800, 37500, 38100, 39200, 40400, 41200],
    agenda: [
      { id: "oa1", time: "10:45", title: "Carrier SLA review", detail: "Emeka, Owen" },
      { id: "oa2", time: "13:00", title: "Webhook sync health check", detail: "Idris, Teodor" },
      { id: "oa3", time: "15:30", title: "Support queue triage", detail: "Owen" },
    ],
  },
  finance: {
    attention: [
      { id: "f1", title: "Monthly expense close in two days", detail: "Four receipts still need category sign-off", href: "/expenses", action: "Open expenses" },
      { id: "f2", title: "Overdue receivables at $11,420", detail: "Two invoices past 10-day grace period", href: "/invoices", action: "Review invoices" },
    ],
    metrics: [
      { id: "cash", label: "Net cash collected", format: "money", current: 74900, previous: 69800, trend: [59, 61, 63, 64, 66, 67, 68, 69, 70, 72, 73, 75] },
      { id: "burn", label: "Operating expenses", format: "money", current: 31450, previous: 33200, trend: [36, 35, 35, 34, 34, 34, 33, 33, 33, 32, 32, 31], lowerIsBetter: true },
      { id: "margin", label: "Gross margin", format: "percent", current: 0.784, previous: 0.768, trend: [74, 75, 75, 76, 76, 76, 77, 77, 77, 78, 78, 78] },
      { id: "dso", label: "Days sales outstanding", format: "number", current: 18, previous: 22, trend: [26, 25, 25, 24, 24, 23, 23, 22, 22, 20, 19, 18], lowerIsBetter: true },
    ],
    revenue: [59200, 61400, 63100, 64500, 66000, 67200, 68400, 69100, 69800, 71600, 73400, 74900],
    agenda: [
      { id: "fa1", time: "11:00", title: "Q4 tax accrual check", detail: "Nadia" },
      { id: "fa2", time: "14:30", title: "Vendor contract renewals", detail: "Nadia, Maren" },
      { id: "fa3", time: "16:00", title: "Payroll reconciliation", detail: "Nadia" },
    ],
  },
};

/** Returns the overview brief for a workspace and area perspective. */
export function getBrief(tenantId: TenantId, area: OverviewArea): Brief {
  if (area === "executive") return briefs[tenantId];
  return areaOverrides[area];
}
