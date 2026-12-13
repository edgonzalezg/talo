import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialShipments } from "../data";
import type { DeliveryStatus, Shipment } from "./types";

interface LogisticsState {
  shipments: readonly Shipment[];
  /** Moves a shipment to a specific delivery milestone stage. */
  setStage: (id: string, stage: number) => void;
  /** Adds a new delivery route to the workspace tracker. */
  addShipment: (shipment: Shipment) => void;
}

/** Derives delivery status from milestone index. */
function statusForStage(stage: number): DeliveryStatus {
  if (stage >= 3) return "delivered";
  if (stage === 2) return "customs";
  return "in-transit";
}

/** Workspace-scoped store for active deliveries and routes. */
export const useLogistics = createTenantStore<LogisticsState>((tenantId) => (set) => ({
  shipments: initialShipments[tenantId],
  setStage: (id, stage) =>
    set(({ shipments }) => ({
      shipments: shipments.map((shipment) =>
        shipment.id === id
          ? {
              ...shipment,
              stage,
              status: statusForStage(stage),
              eta: stage >= 3 ? "Delivered Dec 14" : shipment.eta,
            }
          : shipment,
      ),
    })),
  addShipment: (shipment) =>
    set(({ shipments }) => ({ shipments: [shipment, ...shipments] })),
}));
