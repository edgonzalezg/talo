"use client";

import NumberFlow from "@number-flow/react";
import { useState } from "react";
import { formatCompact, formatDelta, formatMoney } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { SheetSection } from "@/shared/ui/sheet";
import { TrendChart } from "@/shared/ui/trend-chart";
import type { RevenuePoint } from "../data";

const wholeMoney = (value: number) => formatMoney(value, { whole: true });

const columns: DataTableColumn<RevenuePoint>[] = [
  { accessorKey: "label", header: "Ending", enableSorting: false },
  {
    accessorKey: "current",
    header: "This period",
    sortFn: "basic",
    cell: ({ row }) => wholeMoney(row.original.current),
  },
  {
    accessorKey: "previous",
    header: "Period before",
    sortFn: "basic",
    cell: ({ row }) => wholeMoney(row.original.previous),
  },
];

const sum = (points: readonly RevenuePoint[], key: "current" | "previous") =>
  points.reduce((total, point) => total + point[key], 0);

/** Revenue against the period before, as a chart or as a table. */
export function RevenuePanel({ data }: { data: RevenuePoint[] }) {
  const [view, setView] = useState<"chart" | "table">("chart");
  const current = sum(data, "current");
  const previous = sum(data, "previous");

  return (
    <SheetSection
      title="Revenue"
      action={
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setView(view === "chart" ? "table" : "chart")}
        >
          {view === "chart" ? "Show as table" : "Show as chart"}
        </Button>
      }
    >
      <p className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <NumberFlow
          value={current}
          format={{
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
          }}
          className="font-display text-4xl font-title tracking-title tabular-nums"
        />
        <span className="text-sm text-ink-subtle">
          {formatDelta((current - previous) / previous)} against{" "}
          {wholeMoney(previous)} before
        </span>
      </p>
      {view === "chart" ? (
        <TrendChart
          label="Revenue compared with the period before"
          data={data}
          xKey="label"
          series={[
            { key: "current", label: "This period", color: 1 },
            { key: "previous", label: "Period before", color: "muted" },
          ]}
          formatValue={wholeMoney}
          formatTick={(value) => `$${formatCompact(value)}`}
          height={320}
        />
      ) : (
        <ScrollArea className="-mx-5 max-h-92 border-t border-line">
          <DataTable
            caption="Revenue by date"
            columns={columns}
            data={data}
            getRowId={(row) => row.label}
            numeric={["current", "previous"]}
          />
        </ScrollArea>
      )}
    </SheetSection>
  );
}
