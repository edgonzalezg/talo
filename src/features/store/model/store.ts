import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialBuyers, initialOrders, initialProducts } from "../data";
import type { OrderStatus, StoreBuyer, StoreOrder, StoreProduct } from "./types";

interface StoreState {
  products: readonly StoreProduct[];
  orders: readonly StoreOrder[];
  buyers: readonly StoreBuyer[];
  /** Adds a new product to the workspace catalog. */
  addProduct: (product: StoreProduct) => void;
  /** Updates order fulfillment or refund state. */
  setOrderStatus: (orderId: string, status: OrderStatus) => void;
}

/** Workspace-scoped store for products, orders and customers. */
export const useStore = createTenantStore<StoreState>((tenantId) => (set) => ({
  products: initialProducts[tenantId],
  orders: initialOrders[tenantId],
  buyers: initialBuyers[tenantId],
  addProduct: (product) =>
    set(({ products }) => ({ products: [product, ...products] })),
  setOrderStatus: (orderId, status) =>
    set(({ orders }) => ({
      orders: orders.map((order) =>
        order.id === orderId ? { ...order, status } : order,
      ),
    })),
}));
