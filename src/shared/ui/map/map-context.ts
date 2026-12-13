import type { Map as MapEngine } from "maplibre-gl";
import { createContext, use } from "react";
import type { MapColors } from "./map-colors";

/** Longitude and latitude. */
export type Position = readonly [number, number];

interface MapContextValue {
  map: MapEngine;
  /** Theme colors for what the app draws on the canvas. */
  colors: MapColors;
}

export const MapContext = createContext<MapContextValue | null>(null);

/** Map of the closest `MapView`, for parts that draw on it or move it. */
export function useMap() {
  const value = use(MapContext);
  if (!value) throw new Error("This component must be inside a MapView.");
  return value;
}

/** Removes a layer and its source, unless the whole map is already gone. */
export function removeLayer(map: MapEngine, id: string) {
  if (!map.style) return;
  if (map.getLayer(id)) map.removeLayer(id);
  if (map.getSource(id)) map.removeSource(id);
}
