"use client";

import "maplibre-gl/dist/maplibre-gl.css";

import { Map as MapEngine, setWorkerUrl } from "maplibre-gl";
import { type ReactNode, useCallback, useMemo, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { onThemeChange, readMapColors } from "./map-colors";
import { MapContext } from "./map-context";
import { createMapStyle, keepAppLayers } from "./map-style";

// Copied there by `scripts/copy-map-worker.mjs`.
setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

interface MapViewProps {
  /** Markers, lines, popups and controls. */
  children?: ReactNode;
  className?: string;
}

/** Map in the colors of the theme; its parts go inside as children. */
export function MapView({ children, className }: MapViewProps) {
  const [map, setMap] = useState<MapEngine | null>(null);
  const [colors, setColors] = useState(readMapColors);
  const [failed, setFailed] = useState(false);

  const attach = useCallback((container: HTMLDivElement) => {
    const engine = new MapEngine({
      container,
      style: createMapStyle(readMapColors()),
      center: [4, 52],
      zoom: 3.4,
      minZoom: 1,
      maxZoom: 17,
      // Keeps the page scrolling; Ctrl plus the wheel zooms the map.
      cooperativeGestures: true,
      attributionControl: { compact: true },
    });
    engine.on("error", () => setFailed(true));
    engine.on("load", () => setFailed(false));
    // Lines and groups need the style, so the children wait for it.
    engine.once("style.load", () => setMap(engine));
    const stopWatching = onThemeChange(() => {
      const next = readMapColors();
      setColors(next);
      engine.setStyle(createMapStyle(next), { transformStyle: keepAppLayers });
    });
    return () => {
      stopWatching();
      engine.remove();
      setMap(null);
    };
  }, []);

  const context = useMemo(() => map && { map, colors }, [map, colors]);

  return (
    <div className={cn("relative bg-surface", className)}>
      {/* The map sets its own `position`, so the wrapper gives it a size. */}
      <div className="absolute inset-0">
        <div ref={attach} className="size-full" />
      </div>
      {context && <MapContext value={context}>{children}</MapContext>}
      {failed && (
        <p
          role="status"
          className="absolute start-4 top-4 max-w-72 animate-appear rounded-md border border-line bg-raised px-3 py-2 text-sm text-ink-muted shadow-raised"
        >
          Part of the base map did not load.
        </p>
      )}
    </div>
  );
}
