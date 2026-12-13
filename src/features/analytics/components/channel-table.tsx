"use client";

import { formatMoney, formatNumber, formatPercent } from "@/shared/lib/format";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import type { Channel } from "../data";

/** Builds the columns; bars share the scale of the largest channel. */
function createColumns(maxRevenue: number): DataTableColumn<Channel>[] {
  return [
    {
      accessorKey: "name",
      header: "Channel",
      sortFn: "text",
      cell: ({ row }) => <span className="text-ink">{row.original.name}</span>,
    },
    {
      accessorKey: "visitors",
      header: "Visitors",
      sortFn: "basic",
      cell: ({ row }) => formatNumber(row.original.visitors),
    },
    {
      accessorKey: "signups",
      header: "Sign-ups",
      sortFn: "basic",
      cell: ({ row }) => formatNumber(row.original.signups),
    },
    {
      id: "rate",
      header: "Rate",
      accessorFn: (channel) => channel.signups / channel.visitors,
      sortFn: "basic",
      cell: ({ row }) =>
        formatPercent(row.original.signups / row.original.visitors),
    },
    {
      accessorKey: "revenue",
      header: "Revenue",
      sortFn: "basic",
      cell: ({ row }) => (
        <span className="flex items-center justify-end gap-3">
          <span aria-hidden className="hidden h-2 w-28 @lg:block">
            <span
              className="block h-full rounded-e-sm bg-chart-1"
              style={{ width: `${(row.original.revenue / maxRevenue) * 100}%` }}
            />
          </span>
          <span className="min-w-16 text-ink">
            {formatMoney(row.original.revenue, { whole: true })}
          </span>
        </span>
      ),
    },
  ];
}

/** Where customers come from and what each source brings in. */
export function ChannelTable({ channels }: { channels: Channel[] }) {
  const maxRevenue = Math.max(...channels.map(({ revenue }) => revenue));

  return (
    <DataTable
      caption="Acquisition by channel"
      columns={createColumns(maxRevenue)}
      data={channels}
      getRowId={(channel) => channel.id}
      numeric={["visitors", "signups", "rate", "revenue"]}
      secondary={["visitors", "signups"]}
      initialSorting={[{ id: "revenue", desc: true }]}
    />
  );
}
