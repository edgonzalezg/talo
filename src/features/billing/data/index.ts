import { formatNumber } from "@/shared/lib/format";
import {
  getTenant,
  type PlanId,
  planLimits,
  type TenantId,
} from "@/shared/tenancy/tenants";

export type BillingCycle = "monthly" | "yearly";

export interface Plan {
  id: PlanId;
  name: string;
  /** Dollars per month when paid monthly. */
  monthly: number;
  seats: string;
  storage: string;
  history: string;
  support: string;
}

export const plans: readonly Plan[] = [
  { id: "starter", name: "Starter", monthly: 24, seats: "3", storage: "20 GB", history: "3 months", support: "Email" },
  { id: "team", name: "Team", monthly: 96, seats: "12", storage: "100 GB", history: "2 years", support: "Email and chat" },
  { id: "company", name: "Company", monthly: 280, seats: "50", storage: "1 TB", history: "Unlimited", support: "Named contact" },
];

/** Months paid in a year of the yearly cycle. */
export const PAID_MONTHS_PER_YEAR = 10;

/** Returns what a plan costs per charge in the given cycle. */
export function getPlanPrice(plan: Plan, cycle: BillingCycle) {
  return cycle === "monthly" ? plan.monthly : plan.monthly * PAID_MONTHS_PER_YEAR;
}

export interface UsageItem {
  id: string;
  label: string;
  value: number;
  max: number;
  valueText: string;
}

export interface Charge {
  id: string;
  date: string;
  description: string;
  amount: number;
  paid: boolean;
}

/** Use and payments of one workspace. */
interface Account {
  card: string;
  seats: number;
  /** Gigabytes in use. */
  storage: number;
  messages: { used: number; max: number };
  charges: Charge[];
}

export const accounts: Record<TenantId, Account> = {
  northfold: {
    card: "Visa ending in 4242, which expires in 08/28",
    seats: 8,
    storage: 91,
    messages: { used: 412, max: 1000 },
    charges: [
      { id: "CH-1206", date: "2026-12-06", description: "Team plan, December", amount: 96, paid: true },
      { id: "CH-1106", date: "2026-11-06", description: "Team plan, November", amount: 96, paid: true },
      { id: "CH-1021", date: "2026-10-21", description: "Extra storage, 50 GB", amount: 18, paid: true },
      { id: "CH-1006", date: "2026-10-06", description: "Team plan, October", amount: 96, paid: true },
      { id: "CH-0906", date: "2026-09-06", description: "Team plan, September", amount: 96, paid: false },
    ],
  },
  "harbour-pine": {
    card: "Mastercard ending in 4444, which expires in 02/29",
    seats: 5,
    storage: 339,
    messages: { used: 96, max: 5000 },
    charges: [
      { id: "CH-1206", date: "2026-12-06", description: "Company plan, December", amount: 280, paid: true },
      { id: "CH-1106", date: "2026-11-06", description: "Company plan, November", amount: 280, paid: true },
    ],
  },
  lumen: {
    card: "Visa ending in 1881, which expires in 11/27",
    seats: 3,
    storage: 6,
    messages: { used: 18, max: 100 },
    charges: [
      { id: "CH-1206", date: "2026-12-06", description: "Starter plan, December", amount: 24, paid: true },
    ],
  },
};

/** Compares what a workspace uses with what its plan includes. */
export function getUsage(tenantId: TenantId): UsageItem[] {
  const { seats, storage, messages } = accounts[tenantId];
  const limits = planLimits[getTenant(tenantId).plan];
  const gigabytes = limits.storage / 1e9;
  return [
    { id: "seats", label: "Seats", value: seats, max: limits.seats, valueText: `${seats} of ${limits.seats}` },
    { id: "storage", label: "Storage", value: storage, max: gigabytes, valueText: `${storage} of ${formatNumber(gigabytes)} GB` },
    { id: "assistant", label: "Assistant messages", value: messages.used, max: messages.max, valueText: `${messages.used} of ${formatNumber(messages.max)}` },
  ];
}
