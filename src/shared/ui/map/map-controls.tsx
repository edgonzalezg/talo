"use client";

import {
  CompassIcon,
  CornersInIcon,
  CornersOutIcon,
  CrosshairSimpleIcon,
  GlobeHemisphereWestIcon,
  MinusIcon,
  PlusIcon,
} from "@phosphor-icons/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { IconButton } from "../icon-button";
import { type Position, useMap } from "./map-context";
import { MapMarker } from "./map-marker";

/** Follows the browser in and out of full screen. */
function onFullscreenChange(callback: () => void) {
  document.addEventListener("fullscreenchange", callback);
  return () => document.removeEventListener("fullscreenchange", callback);
}

/** Zoom, north, flat or globe, own position and full screen. */
export function MapControls() {
  const { map } = useMap();
  const [bearing, setBearing] = useState(0);
  const [globe, setGlobe] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const fullscreen = useSyncExternalStore(
    onFullscreenChange,
    () => document.fullscreenElement !== null,
  );

  useEffect(() => {
    const read = () => setBearing(map.getBearing());
    map.on("rotate", read);
    return () => {
      map.off("rotate", read);
    };
  }, [map]);

  const toggleGlobe = () => {
    map.setProjection({ type: globe ? "mercator" : "globe" });
    if (!globe) map.easeTo({ zoom: Math.min(map.getZoom(), 2.2) });
    setGlobe(!globe);
  };

  const locate = () =>
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition([coords.longitude, coords.latitude]);
        map.flyTo({ center: [coords.longitude, coords.latitude], zoom: 11 });
      },
      () => toast.error("The browser did not share your position."),
    );

  const toggleFullscreen = () => {
    const view = map.getContainer().parentElement?.parentElement;
    void (fullscreen ? document.exitFullscreen() : view?.requestFullscreen());
  };

  return (
    <>
      {position && (
        <MapMarker at={position}>
          <span
            role="img"
            aria-label="You are here"
            className="block size-4 rounded-avatar border-2 border-surface bg-ink shadow-raised"
          />
        </MapMarker>
      )}
      <div
        role="group"
        aria-label="Map controls"
        className="absolute end-4 top-4 flex flex-col gap-1"
      >
        <IconButton label="Zoom in" variant="outline" onClick={() => map.zoomIn()}>
          <PlusIcon size={16} />
        </IconButton>
        <IconButton label="Zoom out" variant="outline" onClick={() => map.zoomOut()}>
          <MinusIcon size={16} />
        </IconButton>
        <IconButton
          label="Point north"
          variant="outline"
          onClick={() => map.resetNorthPitch()}
        >
          <CompassIcon size={16} style={{ rotate: `${-bearing}deg` }} />
        </IconButton>
        <IconButton
          label={globe ? "Show flat map" : "Show globe"}
          variant="outline"
          onClick={toggleGlobe}
        >
          <GlobeHemisphereWestIcon size={16} weight={globe ? "fill" : "regular"} />
        </IconButton>
        <IconButton label="Go to my position" variant="outline" onClick={locate}>
          <CrosshairSimpleIcon size={16} />
        </IconButton>
        <IconButton
          label={fullscreen ? "Leave full screen" : "Full screen"}
          variant="outline"
          onClick={toggleFullscreen}
        >
          {fullscreen ? <CornersInIcon size={16} /> : <CornersOutIcon size={16} />}
        </IconButton>
      </div>
    </>
  );
}
