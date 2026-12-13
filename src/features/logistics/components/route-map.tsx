"use client";

import { useMemo } from "react";
import { cities } from "@/shared/customers/types";
import { createArc } from "@/shared/ui/map/arc";
import { MapCamera } from "@/shared/ui/map/map-camera";
import { MapControls } from "@/shared/ui/map/map-controls";
import { MapLines } from "@/shared/ui/map/map-lines";
import { MapMarker } from "@/shared/ui/map/map-marker";
import { MapView } from "@/shared/ui/map/map-view";
import type { Shipment } from "../model/types";

interface RouteMapProps {
  shipments: readonly Shipment[];
  selected: Shipment | undefined;
  onSelect: (id: string) => void;
}

/** MapLibre view drawing curved arcs between delivery origin and destination cities. */
export default function RouteMap({
  shipments,
  selected,
  onSelect,
}: RouteMapProps) {
  const points = useMemo(
    () =>
      shipments.flatMap((item) => [
        cities[item.origin].at,
        cities[item.destination].at,
      ]),
    [shipments],
  );
  const arcs = useMemo(
    () =>
      shipments.map((item) =>
        createArc(cities[item.origin].at, cities[item.destination].at),
      ),
    [shipments],
  );

  return (
    <MapView className="h-full min-h-96">
      <MapCamera
        points={points}
        target={selected && cities[selected.destination].at}
      />
      <MapLines lines={arcs} width={2} />
      {shipments.map((item) => {
        const dest = cities[item.destination];
        const active = item.id === selected?.id;
        return (
          <MapMarker key={item.id} at={dest.at}>
            <button
              type="button"
              aria-label={`${item.code} to ${dest.name}`}
              onClick={() => onSelect(item.id)}
              className={
                active
                  ? "flex items-center gap-1.5 rounded-md border border-accent bg-accent px-2 py-1 text-xs font-medium text-on-accent shadow-raised"
                  : "flex items-center gap-1.5 rounded-md border border-line bg-raised px-2 py-1 text-xs font-medium text-ink shadow-control hover:bg-hover"
              }
            >
              <span>{dest.name}</span>
            </button>
          </MapMarker>
        );
      })}
      <MapControls />
    </MapView>
  );
}
