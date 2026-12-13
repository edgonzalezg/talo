export type ProductStatus = "active" | "low-stock" | "draft";
export type OrderStatus = "pending" | "fulfilled" | "refunded";

/** Catalog product sold through the workspace store. */
export interface StoreProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
}

/** Order placed by a buyer in the workspace store. */
export interface StoreOrder {
  id: string;
  number: string;
  customerId: string;
  items: number;
  total: number;
  date: string;
  status: OrderStatus;
}

/** Buyer profile tracked across store orders. */
export interface StoreBuyer {
  id: string;
  name: string;
  company: string;
  email: string;
  city: string;
  orders: number;
  spent: number;
}
