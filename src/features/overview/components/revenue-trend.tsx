"use client";

import { formatCompact, formatMoney } from "@/shared/lib/format";
import { TrendChart } from "@/shared/ui/trend-chart";

interface RevenueTrendProps {
  /** Name of the amount, such as `Recurring revenue`. */
  label: string;
  data: readonly { week: string; revenue: number }[];
}

/** Income of the last twelve weeks. */
export function RevenueTrend({ label, data }: RevenueTrendProps) {
  return (
    <TrendChart
      label={`${label} by week`}
      data={data}
      xKey="week"
      series={[{ key: "revenue", label, color: 1 }]}
      formatValue={(value) => formatMoney(value, { whole: true })}
      formatTick={(value) => `$${formatCompact(value)}`}
    />
  );
}
