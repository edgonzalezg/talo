import type { CityId } from "@/shared/customers/types";
import type { TenantId } from "@/shared/tenancy/tenants";

export const mapModes = [
  { value: "places", label: "Places" },
  { value: "revenue", label: "Revenue" },
  { value: "connections", label: "Connections" },
] as const;

export type MapMode = (typeof mapModes)[number]["value"];

/** City each workspace works from. */
export const homeByTenant: Record<TenantId, CityId> = {
  northfold: "london",
  "harbour-pine": "bristol",
  lumen: "copenhagen",
};
