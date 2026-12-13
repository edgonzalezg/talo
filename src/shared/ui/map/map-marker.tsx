"use client";

import { Marker, Popup } from "maplibre-gl";
import { type ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { type Position, useMap } from "./map-context";

/** Creates the element that the map places and React fills. */
function useHost(className: string) {
  const [host] = useState(() => {
    const element = document.createElement("div");
    element.className = className;
    return element;
  });
  return host;
}

interface MapMarkerProps {
  at: Position;
  children: ReactNode;
}

/** Puts any element on a point of the map. */
export function MapMarker({ at, children }: MapMarkerProps) {
  const { map } = useMap();
  const element = useHost("hover:z-10 has-aria-pressed:z-20");
  const [longitude, latitude] = at;

  useEffect(() => {
    const marker = new Marker({ element })
      .setLngLat([longitude, latitude])
      .addTo(map);
    return () => {
      marker.remove();
    };
  }, [map, element, longitude, latitude]);

  return createPortal(children, element);
}

/** Card tied to a point of the map; it moves to the side that has room. */
export function MapPopup({ at, children }: MapMarkerProps) {
  const { map } = useMap();
  const content = useHost("popup-host");
  const [longitude, latitude] = at;

  useEffect(() => {
    const popup = new Popup({
      closeButton: false,
      closeOnClick: false,
      focusAfterOpen: false,
      maxWidth: "20rem",
      offset: 14,
    })
      .setLngLat([longitude, latitude])
      .setDOMContent(content)
      .addTo(map);
    return () => {
      popup.remove();
    };
  }, [map, content, longitude, latitude]);

  return createPortal(
    <div className="w-64 animate-appear rounded-md border border-line bg-raised p-4 font-sans text-sm text-ink shadow-raised">
      {children}
    </div>,
    content,
  );
}
