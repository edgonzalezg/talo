"use client";

import { formatDate, formatMoney } from "@/shared/lib/format";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { Status } from "@/shared/ui/status";
import type { Charge } from "../data";

const columns: DataTableColumn<Charge>[] = [
  {
    accessorKey: "date",
    header: "Date",
    sortFn: "text",
    cell: ({ row }) => formatDate(row.original.date),
  },
  {
    accessorKey: "description",
    header: "Description",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="text-ink">{row.original.description}</span>
    ),
  },
  {
    id: "status",
    header: "Status",
    accessorFn: (charge) => (charge.paid ? "Paid" : "Refunded"),
    sortFn: "text",
    cell: ({ row }) => (
      <Status tone={row.original.paid ? "success" : "neutral"}>
        {row.original.paid ? "Paid" : "Refunded"}
      </Status>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    sortFn: "basic",
    cell: ({ row }) => formatMoney(row.original.amount),
  },
];

/** Past charges to the workspace. */
export function ChargeTable({ charges }: { charges: Charge[] }) {
  return (
    <DataTable
      caption="Past charges"
      columns={columns}
      data={charges}
      getRowId={(charge) => charge.id}
      numeric={["amount"]}
      secondary={["status"]}
      initialSorting={[{ id: "date", desc: true }]}
    />
  );
}
