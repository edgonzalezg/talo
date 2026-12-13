import type {
  ExpressionSpecification,
  LayerSpecification,
  StyleSpecification,
} from "maplibre-gl";
import type { MapColors } from "./map-colors";

const TILES = "https://tiles.openfreemap.org";

/** Layer the lines of the app go under, so names stay readable. */
export const LABELS_LAYER = "water-names";

const mainRoads = ["motorway", "trunk", "primary"];
const streets = ["secondary", "tertiary", "minor", "service"];

/** Matches the features whose class is one of the list. */
function classIs(classes: string[]): ExpressionSpecification {
  return ["match", ["get", "class"], classes, true, false];
}

/** Text of a place, in English when the map has it. */
const nameField: ExpressionSpecification = [
  "coalesce",
  ["get", "name:en"],
  ["get", "name"],
];

/** Land, water, parks, buildings, roads and borders. */
function createShapeLayers(colors: MapColors): LayerSpecification[] {
  return [
    {
      id: "land",
      type: "background",
      paint: { "background-color": colors.land },
    },
    {
      id: "green",
      type: "fill",
      source: "base",
      "source-layer": "landcover",
      paint: { "fill-color": colors.green },
    },
    {
      id: "parks",
      type: "fill",
      source: "base",
      "source-layer": "park",
      paint: { "fill-color": colors.green },
    },
    {
      id: "water",
      type: "fill",
      source: "base",
      "source-layer": "water",
      paint: { "fill-color": colors.water },
    },
    {
      id: "rivers",
      type: "line",
      source: "base",
      "source-layer": "waterway",
      minzoom: 7,
      paint: { "line-color": colors.water, "line-width": 1.5 },
    },
    {
      id: "buildings",
      type: "fill",
      source: "base",
      "source-layer": "building",
      minzoom: 13,
      paint: {
        "fill-color": colors.green,
        "fill-outline-color": colors.line,
      },
    },
    {
      id: "streets",
      type: "line",
      source: "base",
      "source-layer": "transportation",
      minzoom: 11,
      filter: classIs(streets),
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": colors.line,
        "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 11, 0.5, 17, 9],
      },
    },
    {
      id: "main-roads",
      type: "line",
      source: "base",
      "source-layer": "transportation",
      minzoom: 5,
      filter: classIs(mainRoads),
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": colors.border,
        "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 5, 0.5, 17, 14],
      },
    },
    {
      id: "regions",
      type: "line",
      source: "base",
      "source-layer": "boundary",
      minzoom: 5,
      filter: ["==", ["get", "admin_level"], 4],
      paint: { "line-color": colors.line, "line-dasharray": [3, 2] },
    },
    {
      id: "borders",
      type: "line",
      source: "base",
      "source-layer": "boundary",
      filter: [
        "all",
        ["==", ["get", "admin_level"], 2],
        ["!=", ["get", "maritime"], 1],
      ],
      paint: { "line-color": colors.border, "line-width": 1 },
    },
  ];
}

/** Names of seas, streets and places. */
function createNameLayers(colors: MapColors): LayerSpecification[] {
  const paint = {
    "text-color": colors.label,
    "text-halo-color": colors.land,
    "text-halo-width": 1.25,
  };
  const font = { "text-font": ["Noto Sans Regular"], "text-field": nameField };
  return [
    {
      id: LABELS_LAYER,
      type: "symbol",
      source: "base",
      "source-layer": "water_name",
      filter: ["==", ["geometry-type"], "Point"],
      layout: { ...font, "text-size": 11, "text-max-width": 6 },
      paint: { ...paint, "text-halo-color": colors.water },
    },
    {
      id: "street-names",
      type: "symbol",
      source: "base",
      "source-layer": "transportation_name",
      minzoom: 13,
      layout: { ...font, "text-size": 11, "symbol-placement": "line" },
      paint,
    },
    {
      id: "places",
      type: "symbol",
      source: "base",
      "source-layer": "place",
      filter: [
        "step",
        ["zoom"],
        ["==", ["get", "class"], "country"],
        5,
        ["==", ["get", "class"], "city"],
        9,
        classIs(["city", "town"]),
        12,
        classIs(["city", "town", "village", "suburb", "neighbourhood"]),
      ],
      layout: { ...font, "text-size": 12, "text-max-width": 8 },
      paint,
    },
  ];
}

/** Quiet base map in the colors of the theme, from countries down to streets. */
export function createMapStyle(colors: MapColors): StyleSpecification {
  return {
    version: 8,
    glyphs: `${TILES}/fonts/{fontstack}/{range}.pbf`,
    sources: { base: { type: "vector", url: `${TILES}/planet` } },
    layers: [...createShapeLayers(colors), ...createNameLayers(colors)],
  };
}

/** Keeps what the app drew on the map when the base changes its colors. */
export function keepAppLayers(
  previous: StyleSpecification | undefined,
  next: StyleSpecification,
): StyleSpecification {
  if (!previous) return next;
  const own = previous.layers.filter(
    (layer) => "source" in layer && layer.source !== "base",
  );
  const labels = next.layers.findIndex(({ id }) => id === LABELS_LAYER);
  return {
    ...next,
    projection: previous.projection,
    sources: { ...previous.sources, ...next.sources },
    layers: [
      ...next.layers.slice(0, labels),
      ...own,
      ...next.layers.slice(labels),
    ],
  };
}
