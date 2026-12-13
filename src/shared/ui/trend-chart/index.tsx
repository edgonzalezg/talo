"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
  XAxis,
  YAxis,
} from "recharts";

export interface TrendSeries {
  key: string;
  label: string;
  /** Categorical slot of the active theme; `muted` is for comparisons. */
  color: 1 | 2 | 3 | "muted";
}

interface TrendChartProps {
  /** Summary of the chart for assistive technology. */
  label: string;
  data: readonly Record<string, string | number>[];
  /** Key that holds the text of the horizontal axis. */
  xKey: string;
  series: readonly TrendSeries[];
  formatValue: (value: number) => string;
  /** Shorter format for the vertical axis. */
  formatTick?: (value: number) => string;
  height?: number;
}

/** Resolves a series slot to its CSS color. */
function seriesColor({ color }: TrendSeries) {
  return color === "muted"
    ? "var(--ds-color-ink-subtle)"
    : `var(--ds-color-chart-${color})`;
}

/** Short line that identifies a series in the legend and the tooltip. */
function SeriesKey({ series }: { series: TrendSeries }) {
  return (
    <svg aria-hidden viewBox="0 0 14 2" className="h-0.5 w-3.5 shrink-0">
      <line
        x2={14}
        y1={1}
        y2={1}
        stroke={seriesColor(series)}
        strokeWidth={2}
        strokeDasharray={series.color === "muted" ? "3 2" : undefined}
      />
    </svg>
  );
}

/** Lines over time on one axis, with a crosshair that reads every series. */
export function TrendChart({
  label,
  data,
  xKey,
  series,
  formatValue,
  formatTick = formatValue,
  height = 260,
}: TrendChartProps) {
  const renderTooltip = ({ active, label: title, payload }: TooltipContentProps) =>
    active && payload.length > 0 ? (
      <div className="min-w-40 rounded-md border border-line bg-raised px-3 py-2 text-xs shadow-raised">
        <p className="mb-1.5 text-ink-subtle">{title}</p>
        {series.map((item) => {
          const entry = payload.find(({ dataKey }) => dataKey === item.key);
          return entry ? (
            <p key={item.key} className="flex items-center gap-2 leading-5">
              <SeriesKey series={item} />
              <span className="font-medium text-ink tabular-nums">
                {formatValue(Number(entry.value))}
              </span>
              <span className="text-ink-subtle">{item.label}</span>
            </p>
          ) : null;
        })}
      </div>
    ) : null;

  return (
    <figure aria-label={label} className="min-w-0">
      {series.length > 1 && (
        <figcaption className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-subtle">
          {series.map((item) => (
            <span key={item.key} className="inline-flex items-center gap-2">
              <SeriesKey series={item} />
              {item.label}
            </span>
          ))}
        </figcaption>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart
          data={[...data]}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--ds-color-line)" />
          <XAxis
            dataKey={xKey}
            axisLine={{ stroke: "var(--ds-color-line-control)" }}
            tickLine={false}
            tickMargin={10}
            minTickGap={32}
            tick={{ fill: "var(--ds-color-ink-subtle)", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={48}
            tickCount={5}
            tickFormatter={formatTick}
            tick={{ fill: "var(--ds-color-ink-subtle)", fontSize: 12 }}
          />
          <Tooltip
            content={renderTooltip}
            isAnimationActive={false}
            cursor={{ stroke: "var(--ds-color-ink-subtle)", strokeWidth: 1 }}
          />
          {series.length === 1 && (
            <Area
              dataKey={series[0].key}
              type="linear"
              stroke="none"
              fill={seriesColor(series[0])}
              fillOpacity={0.08}
              animationDuration={700}
              animationEasing="ease-out"
              activeDot={false}
              tooltipType="none"
            />
          )}
          {series.map((item) => (
            <Line
              key={item.key}
              dataKey={item.key}
              type="linear"
              stroke={seriesColor(item)}
              strokeWidth={2}
              strokeDasharray={item.color === "muted" ? "4 4" : undefined}
              strokeLinejoin="round"
              dot={false}
              activeDot={{
                r: 4,
                fill: seriesColor(item),
                stroke: "var(--ds-color-surface)",
                strokeWidth: 2,
              }}
              animationDuration={700}
              animationEasing="ease-out"
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </figure>
  );
}
