import { Sparkline } from "@/shared/ui/sparkline";
import type { Metric } from "../data";
import { compareMetric, formatChange, formatMetric } from "../model/metric";

/** One metric: its name, this month, last month, change and trend. */
function MetricRow({ metric }: { metric: Metric }) {
  const { improved } = compareMetric(metric);

  return (
    <tr className="border-b border-line-faint transition-colors duration-150 last:border-b-0 hover:bg-sunken">
      <th
        scope="row"
        className="h-16 ps-5 pe-3 text-start text-sm font-normal text-ink-muted"
      >
        {metric.label}
      </th>
      <td className="px-3 text-end font-display text-xl font-title tracking-title tabular-nums">
        {formatMetric(metric.current, metric.format)}
      </td>
      <td className="hidden px-3 text-end text-sm text-ink-subtle tabular-nums sm:table-cell">
        {formatMetric(metric.previous, metric.format)}
      </td>
      <td className="pe-5 text-end text-sm tabular-nums md:pe-3">
        <span
          className={improved === false ? "text-danger-ink" : "text-ink-muted"}
        >
          {formatChange(metric)}
        </span>
      </td>
      <td className="hidden w-32 pe-5 md:table-cell">
        <Sparkline values={metric.trend} className="ms-auto" />
      </td>
    </tr>
  );
}

/** Monthly figures as a ledger that reads across, in place of metric cards. */
export function MetricLedger({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">
        Key figures this month compared with last month
      </caption>
      <thead>
        <tr className="border-b border-line text-xs text-ink-subtle [&>th]:h-10 [&>th]:px-3 [&>th]:text-end [&>th]:font-medium">
          <th scope="col" className="ps-5! text-start!">
            Measure
          </th>
          <th scope="col">December</th>
          <th scope="col" className="hidden sm:table-cell">
            November
          </th>
          <th scope="col" className="max-md:pe-5!">
            Change
          </th>
          <th scope="col" className="hidden pe-5! md:table-cell">
            12 weeks
          </th>
        </tr>
      </thead>
      <tbody className="stagger">
        {metrics.map((metric) => (
          <MetricRow key={metric.id} metric={metric} />
        ))}
      </tbody>
    </table>
  );
}
