"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { formatMoney } from "@/shared/lib/format";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { HoverCard } from "@/shared/ui/hover-card";
import { MenuItem } from "@/shared/ui/menu";
import { Pagination } from "@/shared/ui/pagination";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Slider } from "@/shared/ui/slider";
import { Status, type StatusTone } from "@/shared/ui/status";
import { ProductDrawer } from "./components/product-drawer";
import { useStore } from "./model/store";
import type {
  OrderStatus,
  ProductStatus,
  StoreBuyer,
  StoreOrder,
  StoreProduct,
} from "./model/types";

type StoreTab = "products" | "orders" | "customers";
const PAGE_SIZE = 4;

const tabs: readonly { value: StoreTab; label: string }[] = [
  { value: "products", label: "Products" },
  { value: "orders", label: "Orders" },
  { value: "customers", label: "Customers" },
];

const productTone: Record<ProductStatus, StatusTone> = {
  active: "success",
  "low-stock": "warning",
  draft: "neutral",
};

const orderTone: Record<OrderStatus, StatusTone> = {
  pending: "accent",
  fulfilled: "success",
  refunded: "danger",
};

/** Workspace storefront covering catalog products, order fulfillment and buyers. */
export function Store() {
  const { products, orders, buyers, addProduct, setOrderStatus } = useStore();
  const [tab, setTab] = useState<StoreTab>("products");
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const buyerById = new Map(buyers.map((buyer) => [buyer.id, buyer]));
  const term = query.trim().toLowerCase();

  const filteredProducts = products.filter(
    (item) =>
      item.price <= maxPrice &&
      (!term ||
        item.name.toLowerCase().includes(term) ||
        item.sku.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)),
  );
  const filteredOrders = orders.filter((order) => {
    if (!term) return true;
    const buyer = buyerById.get(order.customerId);
    return (
      order.number.toLowerCase().includes(term) ||
      (buyer?.name.toLowerCase().includes(term) ?? false) ||
      (buyer?.company.toLowerCase().includes(term) ?? false)
    );
  });
  const filteredBuyers = buyers.filter(
    (buyer) =>
      !term ||
      buyer.name.toLowerCase().includes(term) ||
      buyer.company.toLowerCase().includes(term) ||
      buyer.city.toLowerCase().includes(term),
  );

  const activeCount =
    tab === "products"
      ? filteredProducts.length
      : tab === "orders"
        ? filteredOrders.length
        : filteredBuyers.length;
  const totalPages = Math.max(1, Math.ceil(activeCount / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = <T,>(items: readonly T[]) =>
    items.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleOrderChange = (order: StoreOrder, next: OrderStatus) => {
    const previous = order.status;
    setOrderStatus(order.id, next);
    toast(`Marked ${order.number} as ${next}`, {
      action: {
        label: "Undo",
        onClick: () => setOrderStatus(order.id, previous),
      },
    });
  };

  const productColumns: DataTableColumn<StoreProduct>[] = [
    {
      id: "name",
      accessorKey: "name",
      header: "Product",
      cell: ({ row }) => (
        <div className="min-w-0 py-1">
          <p className="truncate font-medium text-ink">{row.original.name}</p>
          <p className="font-mono text-xs text-ink-subtle">{row.original.sku}</p>
        </div>
      ),
    },
    { id: "category", accessorKey: "category", header: "Category" },
    {
      id: "status",
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Status tone={productTone[row.original.status]}>
          {row.original.status === "low-stock"
            ? "Low stock"
            : row.original.status === "active"
              ? "Active"
              : "Draft"}
        </Status>
      ),
    },
    { id: "stock", accessorKey: "stock", header: "Stock" },
    {
      id: "price",
      accessorKey: "price",
      header: "Price",
      cell: ({ row }) => formatMoney(row.original.price),
    },
  ];

  const orderColumns: DataTableColumn<StoreOrder>[] = [
    {
      id: "number",
      accessorKey: "number",
      header: "Order",
      cell: ({ row }) => (
        <span className="font-mono text-xs font-medium text-ink">
          {row.original.number}
        </span>
      ),
    },
    {
      id: "customer",
      accessorFn: (row) => buyerById.get(row.customerId)?.name ?? "Guest",
      header: "Customer",
      cell: ({ row }) => {
        const buyer = buyerById.get(row.original.customerId);
        if (!buyer) return "Guest";
        return (
          <HoverCard
            trigger={
              <button
                type="button"
                className="text-start font-medium text-ink hover:underline"
              >
                {buyer.name}
              </button>
            }
          >
            <div className="space-y-1">
              <p className="font-medium text-ink">{buyer.name}</p>
              <p className="text-xs text-ink-subtle">
                {buyer.company} · {buyer.city}
              </p>
              <p className="text-xs text-ink-muted">
                {buyer.orders} orders · {formatMoney(buyer.spent)} lifetime
              </p>
            </div>
          </HoverCard>
        );
      },
    },
    { id: "date", accessorKey: "date", header: "Date" },
    {
      id: "status",
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Status tone={orderTone[row.original.status]} className="capitalize">
          {row.original.status}
        </Status>
      ),
    },
    {
      id: "total",
      accessorKey: "total",
      header: "Total",
      cell: ({ row }) => formatMoney(row.original.total),
    },
    {
      id: "action",
      header: "",
      enableSorting: false,
      cell: ({ row }) =>
        row.original.status === "pending" ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleOrderChange(row.original, "fulfilled")}
          >
            Fulfill
          </Button>
        ) : null,
    },
  ];

  const buyerColumns: DataTableColumn<StoreBuyer>[] = [
    {
      id: "name",
      accessorKey: "name",
      header: "Customer",
      cell: ({ row }) => (
        <div className="min-w-0 py-1">
          <p className="truncate font-medium text-ink">{row.original.name}</p>
          <p className="truncate text-xs text-ink-subtle">
            {row.original.company}
          </p>
        </div>
      ),
    },
    { id: "city", accessorKey: "city", header: "City" },
    { id: "email", accessorKey: "email", header: "Email" },
    { id: "orders", accessorKey: "orders", header: "Orders" },
    {
      id: "spent",
      accessorKey: "spent",
      header: "Total spent",
      cell: ({ row }) => formatMoney(row.original.spent),
    },
  ];

  return (
    <Sheet>
      <SheetBar
        title="Storefront"
        meta={`${products.length} products · ${orders.length} orders`}
      >
        <SearchField
          label="Search store"
          value={query}
          onValueChange={(next) => {
            setQuery(next);
            setPage(1);
          }}
          className="w-44"
        />
        <Segmented
          label="Store section"
          value={tab}
          onValueChange={(next) => {
            setTab(next);
            setPage(1);
          }}
          options={tabs}
        />
        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
          <PlusIcon size={15} aria-hidden />
          New product
        </Button>
      </SheetBar>
      <SheetSection className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-3">
        <Breadcrumbs
          items={[
            { label: "Store", onClick: () => setTab("products") },
            { label: tabs.find((item) => item.value === tab)?.label ?? "Products" },
          ]}
        />
        {tab === "products" && (
          <div className="w-60 max-w-full">
            <Slider
              label="Max price"
              min={50}
              max={2000}
              step={50}
              value={maxPrice}
              onValueChange={(next) => {
                setMaxPrice(next);
                setPage(1);
              }}
              valueText={formatMoney(maxPrice)}
            />
          </div>
        )}
      </SheetSection>

      {tab === "products" && (
        <DataTable
          caption="Store products"
          columns={productColumns}
          data={slice(filteredProducts)}
          getRowId={(row) => row.id}
          numeric={["stock", "price"]}
          secondary={["category"]}
          empty={
            <EmptyState
              title="No products under this price"
              description="Raise the maximum price or add a new item to the catalog."
              action={
                <Button variant="outline" onClick={() => setMaxPrice(2000)}>
                  Reset price filter
                </Button>
              }
            />
          }
        />
      )}

      {tab === "orders" && (
        <DataTable
          caption="Store orders"
          columns={orderColumns}
          data={slice(filteredOrders)}
          getRowId={(row) => row.id}
          numeric={["total"]}
          secondary={["date"]}
          rowMenu={(row) => (
            <>
              {row.status !== "fulfilled" && (
                <MenuItem onClick={() => handleOrderChange(row, "fulfilled")}>
                  Mark fulfilled
                </MenuItem>
              )}
              {row.status !== "refunded" && (
                <MenuItem tone="danger" onClick={() => handleOrderChange(row, "refunded")}>
                  Issue refund
                </MenuItem>
              )}
            </>
          )}
          empty={
            <EmptyState
              title="No matching orders"
              description="Clear your search to view all store orders."
            />
          }
        />
      )}

      {tab === "customers" && (
        <DataTable
          caption="Store customers"
          columns={buyerColumns}
          data={slice(filteredBuyers)}
          getRowId={(row) => row.id}
          numeric={["orders", "spent"]}
          secondary={["email"]}
          empty={
            <EmptyState
              title="No matching customers"
              description="Clear your search to see all repeat store buyers."
            />
          }
        />
      )}

      <Pagination
        page={safePage}
        totalPages={totalPages}
        onPageChange={setPage}
        summary={`${activeCount} total in ${tab}`}
      />
      <ProductDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onSave={(product) => {
          addProduct(product);
          setTab("products");
          toast(`Added "${product.name}" to catalog`);
        }}
      />
    </Sheet>
  );
}
