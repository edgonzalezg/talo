import type { TenantId } from "@/shared/tenancy/tenants";
import type { Shipment } from "../model/types";

export const deliveryStages = [
  { id: "dispatched", label: "Dispatched", detail: "Left origin warehouse" },
  { id: "transit", label: "In transit", detail: "On regional linehaul" },
  { id: "hub", label: "Hub clearance", detail: "Customs & sorting" },
  { id: "delivered", label: "Delivered", detail: "Signed by recipient" },
] as const;

/** Sample deliveries per workspace. */
export const initialShipments: Record<TenantId, readonly Shipment[]> = {
  northfold: [
    { id: "sh-1", code: "NF-DEL-904", recipient: "Fjordline Logistics", carrier: "Nordic Freight", origin: "copenhagen", destination: "bergen", eta: "Dec 15, 14:00", stage: 1, status: "in-transit", weightKg: 42 },
    { id: "sh-2", code: "NF-DEL-903", recipient: "Baltic Coldchain", carrier: "Scandia Cargo", origin: "copenhagen", destination: "gdansk", eta: "Dec 14, 17:30", stage: 2, status: "customs", weightKg: 68 },
    { id: "sh-3", code: "NF-DEL-901", recipient: "Atelier Rhone", carrier: "EuroRail Express", origin: "rotterdam", destination: "lyon", eta: "Dec 16, 10:00", stage: 1, status: "in-transit", weightKg: 19 },
    { id: "sh-4", code: "NF-DEL-898", recipient: "Caledonia Press", carrier: "NorthSea Air", origin: "copenhagen", destination: "edinburgh", eta: "Delivered Dec 12", stage: 3, status: "delivered", weightKg: 14 },
  ],
  "harbour-pine": [
    { id: "hp-sh1", code: "HP-DEL-418", recipient: "Alder Hotels", carrier: "TimberLine", origin: "bergen", destination: "stockholm", eta: "Dec 15, 11:00", stage: 1, status: "in-transit", weightKg: 420 },
    { id: "hp-sh2", code: "HP-DEL-415", recipient: "Elbe Studio", carrier: "NorthPort", origin: "bergen", destination: "hamburg", eta: "Dec 14, 19:00", stage: 2, status: "customs", weightKg: 290 },
  ],
  lumen: [
    { id: "lu-sh1", code: "LU-DEL-112", recipient: "Osprey Press", carrier: "Courier Direct", origin: "stockholm", destination: "copenhagen", eta: "Dec 15, 09:30", stage: 1, status: "in-transit", weightKg: 6 },
  ],
};
