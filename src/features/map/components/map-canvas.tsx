"use client";

import { useMemo } from "react";
import { cities, type CityId, type Customer } from "@/shared/customers/types";
import { createArc } from "@/shared/ui/map/arc";
import { MapCamera } from "@/shared/ui/map/map-camera";
import { MapClusters } from "@/shared/ui/map/map-clusters";
import { MapControls } from "@/shared/ui/map/map-controls";
import { MapLines } from "@/shared/ui/map/map-lines";
import { MapMarker, MapPopup } from "@/shared/ui/map/map-marker";
import { MapView } from "@/shared/ui/map/map-view";
import type { MapMode } from "../model/types";
import { CompanyCard } from "./company-card";
import { PlaceMarker } from "./place-marker";
import { RevenueMarker } from "./revenue-marker";

/** Returns where a company is. */
const getPosition = ({ city }: Customer) => cities[city].at;

interface MapCanvasProps {
  customers: readonly Customer[];
  selected: Customer | undefined;
  mode: MapMode;
  /** City of the workspace, where the connections start. */
  home: CityId;
  onSelect: (id: string | null) => void;
}

/** Companies as places, as circles of revenue or as lines from home. */
export default function MapCanvas({
  customers,
  selected,
  mode,
  home,
  onSelect,
}: MapCanvasProps) {
  const points = useMemo(() => customers.map(getPosition), [customers]);
  const arcs = useMemo(
    () => points.map((point) => createArc(cities[home].at, point)),
    [points, home],
  );
  const top = Math.max(...customers.map(({ revenue }) => revenue), 1);

  const renderPlace = (customer: Customer) => (
    <PlaceMarker
      customer={customer}
      selected={customer.id === selected?.id}
      onSelect={() => onSelect(customer.id)}
    />
  );

  return (
    <MapView className="h-full min-h-112">
      <MapCamera points={points} target={selected && getPosition(selected)} />
      {mode === "places" && (
        <MapClusters
          items={customers}
          getPosition={getPosition}
          renderItem={renderPlace}
        />
      )}
      {mode === "revenue" &&
        customers.map((customer) => (
          <MapMarker key={customer.id} at={getPosition(customer)}>
            <RevenueMarker
              customer={customer}
              share={customer.revenue / top}
              selected={customer.id === selected?.id}
              onSelect={() => onSelect(customer.id)}
            />
          </MapMarker>
        ))}
      {mode === "connections" && (
        <>
          <MapLines lines={arcs} width={1.5} />
          {customers.map((customer) => (
            <MapMarker key={customer.id} at={getPosition(customer)}>
              {renderPlace(customer)}
            </MapMarker>
          ))}
          <MapMarker at={cities[home].at}>
            <span
              role="img"
              aria-label={`Your office, ${cities[home].name}`}
              className="pointer-events-none block size-5 rounded-avatar border-4 border-surface bg-ink shadow-raised"
            />
          </MapMarker>
        </>
      )}
      {selected && (
        <MapPopup at={getPosition(selected)}>
          <CompanyCard customer={selected} onClose={() => onSelect(null)} />
        </MapPopup>
      )}
      <MapControls />
    </MapView>
  );
}
