import { addDays, format } from "date-fns";
import { sampleNow } from "@/shared/lib/clock";
import type { TenantId } from "@/shared/tenancy/tenants";

export const periods = [
  { value: "30d", label: "30 days", days: 30, step: 1 },
  { value: "90d", label: "90 days", days: 90, step: 7 },
  { value: "365d", label: "12 months", days: 364, step: 28 },
] as const;

export type PeriodId = (typeof periods)[number]["value"];

export interface RevenuePoint extends Record<string, string | number> {
  label: string;
  current: number;
  previous: number;
}

/** Repeatable daily revenue, with weekly rhythm and slow growth. */
function dailyRevenue(dayOffset: number) {
  const growth = 2720 + dayOffset * 2.4;
  const week = Math.sin((dayOffset * 2 * Math.PI) / 7) * 260;
  const drift = Math.sin(dayOffset / 11) * 180 + Math.cos(dayOffset / 5) * 90;
  return growth + week + drift;
}

/** Sums the daily revenue of a window that ends `endOffset` days from now. */
function sumRevenue(endOffset: number, days: number) {
  let total = 0;
  for (let day = 0; day < days; day += 1) total += dailyRevenue(endOffset - day);
  return Math.round(total);
}

/** Size of each workspace against the sample figures, and how well it keeps customers. */
const profiles: Record<TenantId, { size: number; retention: number }> = {
  northfold: { size: 1, retention: 0 },
  "harbour-pine": { size: 2.4, retention: -0.06 },
  lumen: { size: 0.17, retention: 0.03 },
};

/** Builds the revenue of a period beside the same span before it. */
export function getRevenue(tenantId: TenantId, periodId: PeriodId): RevenuePoint[] {
  const { days, step } =
    periods.find(({ value }) => value === periodId) ?? periods[0];
  const { size } = profiles[tenantId];
  const count = Math.floor(days / step);

  return Array.from({ length: count }, (_, index) => {
    const endOffset = (index + 1 - count) * step;
    return {
      label: format(addDays(sampleNow(), endOffset), "MMM d"),
      current: Math.round(sumRevenue(endOffset, step) * size),
      previous: Math.round(sumRevenue(endOffset - days, step) * size),
    };
  });
}

export interface Channel {
  id: string;
  name: string;
  visitors: number;
  signups: number;
  revenue: number;
}

const channelShares = [
  { id: "referral", name: "Customer referrals", visitors: 6120, signups: 412, revenue: 31400 },
  { id: "search", name: "Organic search", visitors: 18240, signups: 538, revenue: 24650 },
  { id: "partners", name: "Partner directory", visitors: 3980, signups: 197, revenue: 14120 },
  { id: "newsletter", name: "Newsletter", visitors: 5410, signups: 163, revenue: 8230 },
  { id: "ads", name: "Paid ads", visitors: 9870, signups: 121, revenue: 5810 },
] as const satisfies readonly Channel[];

/** Returns acquisition by channel, scaled to the length of the period. */
export function getChannels(tenantId: TenantId, periodId: PeriodId): Channel[] {
  const { days } = periods.find(({ value }) => value === periodId) ?? periods[0];
  const scale = (days / 30) * profiles[tenantId].size;
  return channelShares.map((channel) => ({
    ...channel,
    visitors: Math.round(channel.visitors * scale),
    signups: Math.round(channel.signups * scale),
    revenue: Math.round(channel.revenue * scale),
  }));
}

export interface Cohort {
  month: string;
  customers: number;
  /** Share still active after each month, starting with month one. */
  retained: readonly number[];
}

/** Returns the customers of each signup month and how many stayed. */
export function getCohorts(tenantId: TenantId): Cohort[] {
  const { size, retention } = profiles[tenantId];
  return cohorts.map(({ month, customers, retained }) => ({
    month,
    customers: Math.round(customers * size),
    retained: retained.map((share) => share + retention),
  }));
}

const cohorts: readonly Cohort[] = [
  { month: "Jun", customers: 148, retained: [0.91, 0.86, 0.82, 0.79, 0.77, 0.76] },
  { month: "Jul", customers: 161, retained: [0.9, 0.84, 0.81, 0.78, 0.76] },
  { month: "Aug", customers: 139, retained: [0.88, 0.81, 0.77, 0.74] },
  { month: "Sep", customers: 174, retained: [0.93, 0.88, 0.85] },
  { month: "Oct", customers: 182, retained: [0.94, 0.9] },
  { month: "Nov", customers: 195, retained: [0.94] },
];
