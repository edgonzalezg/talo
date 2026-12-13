"use client";

import type { GeoJSONSource } from "maplibre-gl";
import { type ReactNode, useEffect, useId, useState } from "react";
import { type Position, removeLayer, useMap } from "./map-context";
import { MapMarker } from "./map-marker";

interface Group {
  /** Changes when the group does, so React can tell them apart. */
  key: string;
  at: Position;
  count: number;
  clusterId?: number;
  itemId?: string;
}

interface MapClustersProps<Item extends { id: string }> {
  /** Keep it stable between renders: a new list groups everything again. */
  items: readonly Item[];
  getPosition: (item: Item) => Position;
  renderItem: (item: Item) => ReactNode;
}

/** Markers that join into a count when they would overlap. */
export function MapClusters<Item extends { id: string }>({
  items,
  getPosition,
  renderItem,
}: MapClustersProps<Item>) {
  const { map } = useMap();
  const id = useId();
  const [groups, setGroups] = useState<Group[]>([]);

  useEffect(() => {
    map.addSource(id, {
      type: "geojson",
      cluster: true,
      clusterRadius: 36,
      clusterMaxZoom: 12,
      data: {
        type: "FeatureCollection",
        features: items.map((item) => ({
          type: "Feature",
          properties: { id: item.id },
          geometry: { type: "Point", coordinates: [...getPosition(item)] },
        })),
      },
    });
    // The map only groups what a layer uses, so this one draws nothing.
    map.addLayer({
      id,
      type: "circle",
      source: id,
      paint: { "circle-radius": 0, "circle-opacity": 0 },
    });

    let shown = "";
    const read = () => {
      if (!map.getSource(id) || !map.isSourceLoaded(id)) return;
      const found = new Map<string, Group>();
      for (const { geometry, properties } of map.querySourceFeatures(id)) {
        if (geometry.type !== "Point") continue;
        const [longitude, latitude] = geometry.coordinates;
        const { cluster_id: clusterId, point_count: count = 1 } = properties;
        const key = clusterId ? `group-${clusterId}-${count}` : properties.id;
        found.set(key, {
          key,
          at: [longitude, latitude],
          count,
          clusterId,
          itemId: properties.id,
        });
      }
      // Runs on every frame, so it only updates React when the groups differ.
      const next = [...found.keys()].sort().join();
      if (next === shown) return;
      shown = next;
      setGroups([...found.values()]);
    };
    map.on("render", read);
    return () => {
      map.off("render", read);
      removeLayer(map, id);
    };
  }, [map, id, items, getPosition]);

  const open = async ({ clusterId, at }: Group) => {
    const source = map.getSource<GeoJSONSource>(id);
    if (!source || clusterId === undefined) return;
    const zoom = await source.getClusterExpansionZoom(clusterId);
    map.easeTo({ center: [...at], zoom: zoom + 0.5 });
  };

  return groups.map((group) => {
    const item = items.find((candidate) => candidate.id === group.itemId);
    if (item) {
      return (
        <MapMarker key={group.key} at={getPosition(item)}>
          {renderItem(item)}
        </MapMarker>
      );
    }
    if (group.clusterId === undefined) return null;
    return (
      <MapMarker key={group.key} at={group.at}>
        <button
          type="button"
          aria-label={`Show ${group.count} places here`}
          onClick={() => void open(group)}
          className="flex size-9 animate-appear items-center justify-center rounded-avatar border-2 border-surface bg-accent font-sans text-sm font-medium text-on-accent tabular-nums shadow-raised transition-[scale] duration-200 ease-out hover:scale-110"
        >
          {group.count}
        </button>
      </MapMarker>
    );
  });
}
