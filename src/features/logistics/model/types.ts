import type { CityId } from "@/shared/customers/types";

export type DeliveryStatus = "in-transit" | "customs" | "delivered";

/** Freight delivery tracked between two European cities. */
export interface Shipment {
  id: string;
  code: string;
  recipient: string;
  carrier: string;
  origin: CityId;
  destination: CityId;
  eta: string;
  /** Zero-based stage from 0 (Dispatched) to 3 (Delivered). */
  stage: number;
  status: DeliveryStatus;
  weightKg: number;
}
