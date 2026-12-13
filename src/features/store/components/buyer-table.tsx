import { formatMoney } from "@/shared/lib/format";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import type { StoreBuyer } from "../model/types";

const columns: DataTableColumn<StoreBuyer>[] = [
  {
    accessorKey: "name",
    header: "Customer",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="font-medium text-ink">{row.original.name}</span>
    ),
  },
  { accessorKey: "company", header: "Company", sortFn: "text" },
  { accessorKey: "city", header: "City", sortFn: "text" },
  { accessorKey: "email", header: "Email", sortFn: "text" },
  { accessorKey: "orders", header: "Orders", sortFn: "basic" },
  {
    accessorKey: "spent",
    header: "Spent",
    sortFn: "basic",
    cell: ({ row }) => formatMoney(row.original.spent),
  },
];

/** People who bought in the store and what they spent. */
export function BuyerTable({ buyers }: { buyers: StoreBuyer[] }) {
  return (
    <DataTable
      caption="Store customers"
      columns={columns}
      data={buyers}
      getRowId={({ id }) => id}
      numeric={["orders", "spent"]}
      secondary={["company", "city", "email"]}
      empty={
        <EmptyState
          title="No customers found"
          description="Try another name, company or city."
        />
      }
    />
  );
}
