"use client";

import { toast } from "sonner";
import { formatDate, formatMoney } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { MenuItem } from "@/shared/ui/menu";
import { Status, type StatusTone } from "@/shared/ui/status";
import { useStore } from "../model/store";
import type { OrderStatus, StoreOrder } from "../model/types";

const states: Record<OrderStatus, { label: string; tone: StatusTone }> = {
  pending: { label: "Pending", tone: "accent" },
  fulfilled: { label: "Fulfilled", tone: "success" },
  refunded: { label: "Refunded", tone: "danger" },
};

/** Returns a function that changes an order and offers to undo it. */
function useChangeOrder() {
  const setOrderStatus = useStore((state) => state.setOrderStatus);
  return ({ id, number, status }: StoreOrder, next: OrderStatus) => {
    setOrderStatus(id, next);
    toast(`${number} ${next}`, {
      action: { label: "Undo", onClick: () => setOrderStatus(id, status) },
    });
  };
}

/** State of an order, or the button to send it while it is pending. */
function OrderState({ order }: { order: StoreOrder }) {
  const changeOrder = useChangeOrder();
  if (order.status === "pending") {
    return (
      <Button
        size="sm"
        aria-label={`Fulfill ${order.number}`}
        onClick={() => changeOrder(order, "fulfilled")}
      >
        Fulfill
      </Button>
    );
  }
  const { label, tone } = states[order.status];
  return <Status tone={tone}>{label}</Status>;
}

/** Orders of the store with who placed them. */
export function OrderTable({ orders }: { orders: StoreOrder[] }) {
  const buyers = useStore((state) => state.buyers);
  const changeOrder = useChangeOrder();

  const columns: DataTableColumn<StoreOrder>[] = [
    {
      accessorKey: "number",
      header: "Order",
      sortFn: "text",
      cell: ({ row }) => (
        <span className="font-medium text-ink">{row.original.number}</span>
      ),
    },
    {
      id: "customer",
      accessorFn: ({ customerId }) =>
        buyers.find(({ id }) => id === customerId)?.name ?? "Guest",
      header: "Customer",
      sortFn: "text",
    },
    {
      accessorKey: "date",
      header: "Date",
      sortFn: "text",
      cell: ({ row }) => formatDate(row.original.date),
    },
    {
      accessorKey: "total",
      header: "Total",
      sortFn: "basic",
      cell: ({ row }) => formatMoney(row.original.total),
    },
    {
      accessorKey: "status",
      header: "State",
      sortFn: "text",
      cell: ({ row }) => <OrderState order={row.original} />,
    },
  ];

  return (
    <DataTable
      caption="Store orders"
      columns={columns}
      data={orders}
      getRowId={({ id }) => id}
      numeric={["total", "status"]}
      secondary={["customer", "date"]}
      rowMenu={(order) => (
        <>
          <MenuItem
            disabled={order.status === "fulfilled"}
            onClick={() => changeOrder(order, "fulfilled")}
          >
            Mark fulfilled
          </MenuItem>
          <MenuItem
            tone="danger"
            disabled={order.status === "refunded"}
            onClick={() => changeOrder(order, "refunded")}
          >
            Refund
          </MenuItem>
        </>
      )}
      empty={
        <EmptyState
          title="No orders found"
          description="Try another order number or customer."
        />
      }
    />
  );
}
