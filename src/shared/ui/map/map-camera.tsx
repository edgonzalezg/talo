"use client";

import { LngLatBounds } from "maplibre-gl";
import { useEffect } from "react";
import { type Position, useMap } from "./map-context";

interface MapCameraProps {
  /** Everything to keep in view; keep the list stable between renders. */
  points: readonly Position[];
  /** Place to fly to instead. */
  target?: Position;
}

/** Moves the map to one place, or far enough to show every point. */
export function MapCamera({ points, target }: MapCameraProps) {
  const { map } = useMap();

  useEffect(() => {
    if (target) {
      map.flyTo({ center: [...target], zoom: 6.5 });
    } else if (points.length > 0) {
      const bounds = new LngLatBounds();
      for (const point of points) bounds.extend([...point]);
      map.fitBounds(bounds, { padding: 72, maxZoom: 6.5 });
    }
  }, [map, points, target]);

  return null;
}
