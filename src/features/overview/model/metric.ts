import {
  formatDelta,
  formatMoney,
  formatNumber,
  formatPercent,
} from "@/shared/lib/format";
import type { Metric } from "../data";

/** Formats a value in the unit of its metric. */
export function formatMetric(value: number, format: Metric["format"]) {
  if (format === "money") return formatMoney(value, { whole: true });
  if (format === "percent") return formatPercent(value);
  return formatNumber(value);
}

/** Formats the change: points for percentages, relative change for the rest. */
export function formatChange(metric: Metric) {
  if (metric.format !== "percent") return formatDelta(compareMetric(metric).change);
  const points = (metric.current - metric.previous) * 100;
  const sign = points > 0 ? "+" : points < 0 ? "−" : "";
  return `${sign}${Math.abs(points).toFixed(1)} pt`;
}

/** Compares this month with the last one and judges the direction. */
export function compareMetric({ current, previous, lowerIsBetter }: Metric) {
  const change = previous === 0 ? 0 : (current - previous) / previous;
  const improved = lowerIsBetter ? change < 0 : change > 0;
  return { change, improved: change === 0 ? null : improved };
}
