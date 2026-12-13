"use client";

import type { GeoJSONSource } from "maplibre-gl";
import { useEffect, useId } from "react";
import { cutLine } from "./arc";
import { removeLayer, useMap } from "./map-context";
import { LABELS_LAYER } from "./map-style";

const DRAW_MS = 900;

interface MapLinesProps {
  /** Points of each line; keep the list stable between renders. */
  lines: readonly (readonly [number, number][])[];
  width?: number;
  dashed?: boolean;
}

/** Lines that draw themselves from their start, such as routes or arcs. */
export function MapLines({ lines, width = 2, dashed = false }: MapLinesProps) {
  const { map, colors } = useMap();
  const id = useId();

  useEffect(() => {
    map.addSource(id, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    map.addLayer(
      {
        id,
        type: "line",
        source: id,
        layout: { "line-cap": dashed ? "butt" : "round", "line-join": "round" },
        paint: {
          "line-width": width,
          ...(dashed && { "line-dasharray": [2, 2] }),
        },
      },
      LABELS_LAYER,
    );
    return () => removeLayer(map, id);
  }, [map, id, width, dashed]);

  useEffect(() => {
    if (map.getLayer(id)) map.setPaintProperty(id, "line-color", colors.accent);
  }, [map, id, width, dashed, colors]);

  useEffect(() => {
    const draw = (progress: number) =>
      map.getSource<GeoJSONSource>(id)?.setData({
        type: "MultiLineString",
        coordinates: lines.map((line) => cutLine(line, progress)),
      });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(1);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const elapsed = Math.min((now - start) / DRAW_MS, 1);
      draw(1 - (1 - elapsed) ** 3);
      if (elapsed < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [map, id, width, dashed, lines]);

  return null;
}
