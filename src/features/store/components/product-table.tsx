import { formatMoney } from "@/shared/lib/format";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { Status, type StatusTone } from "@/shared/ui/status";
import type { ProductStatus, StoreProduct } from "../model/types";

const states: Record<ProductStatus, { label: string; tone: StatusTone }> = {
  active: { label: "Active", tone: "success" },
  "low-stock": { label: "Low stock", tone: "warning" },
  draft: { label: "Draft", tone: "neutral" },
};

const columns: DataTableColumn<StoreProduct>[] = [
  {
    accessorKey: "name",
    header: "Product",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="font-medium text-ink">{row.original.name}</span>
    ),
  },
  {
    accessorKey: "sku",
    header: "SKU",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="font-mono text-xs">{row.original.sku}</span>
    ),
  },
  { accessorKey: "category", header: "Category", sortFn: "text" },
  {
    accessorKey: "status",
    header: "State",
    sortFn: "text",
    cell: ({ row }) => {
      const { label, tone } = states[row.original.status];
      return <Status tone={tone}>{label}</Status>;
    },
  },
  { accessorKey: "stock", header: "Stock", sortFn: "basic" },
  {
    accessorKey: "price",
    header: "Price",
    sortFn: "basic",
    cell: ({ row }) => formatMoney(row.original.price),
  },
];

/** Products of the store with their stock and price. */
export function ProductTable({ products }: { products: StoreProduct[] }) {
  return (
    <DataTable
      caption="Store products"
      columns={columns}
      data={products}
      getRowId={({ id }) => id}
      numeric={["stock", "price"]}
      secondary={["sku", "category", "stock"]}
      empty={
        <EmptyState
          title="No products found"
          description="Try another word or add a product."
        />
      }
    />
  );
}
