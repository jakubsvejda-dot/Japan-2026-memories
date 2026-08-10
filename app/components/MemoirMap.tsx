"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap } from "maplibre-gl";

type Focus = "journey" | "fushimi" | "transition" | "osaka" | "rail";

export function MemoirMap({
  dataUrl,
  variant,
  focus,
}: {
  dataUrl: string;
  variant: "journey" | "day" | "rail";
  focus?: Focus;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let cancelled = false;

    Promise.all([import("maplibre-gl"), fetch(dataUrl).then((response) => response.json())])
      .then(([maplibre, geojson]) => {
        if (cancelled || !containerRef.current) return;
        const map = new maplibre.Map({
          container: containerRef.current,
          style: "https://tiles.openfreemap.org/styles/positron",
          center: variant === "journey" ? [136.8, 35.1] : [135.65, 34.82],
          zoom: variant === "journey" ? 4.5 : 8.5,
          attributionControl: { compact: true },
          interactive: true,
          cooperativeGestures: true,
        });
        mapRef.current = map;
        map.on("error", (event) => {
          if ((event.error as Error)?.message?.includes("style")) setFailed(true);
        });
        map.on("load", () => {
          map.addSource("memory", { type: "geojson", data: geojson });
          map.addLayer({
            id: "flight",
            type: "line",
            source: "memory",
            filter: ["==", ["get", "kind"], "flight"],
            paint: {
              "line-color": "#5f6c67",
              "line-width": 1.5,
              "line-dasharray": [2, 3],
              "line-opacity": 0.7,
            },
          });
          map.addLayer({
            id: "route-shadow",
            type: "line",
            source: "memory",
            filter: ["in", ["get", "kind"], ["literal", ["route", "ground-route", "rail"]]],
            paint: { "line-color": "#f7f0e4", "line-width": 8, "line-opacity": 0.92 },
          });
          map.addLayer({
            id: "route",
            type: "line",
            source: "memory",
            filter: ["in", ["get", "kind"], ["literal", ["route", "ground-route", "rail"]]],
            paint: {
              "line-color": variant === "rail" ? "#202c36" : "#c6432a",
              "line-width": variant === "journey" ? 2.5 : 4,
              "line-opacity": 0.95,
            },
          });

          const selectedLabels = [
            "Kyoto",
            "Fushimi Inari",
            "Osaka Dotonbori",
            "Miyajima / Hatsukaichi",
            "Naoshima",
            "Himeji castle",
          ];
          geojson.features
            .filter((feature: GeoJSON.Feature) => feature.geometry.type === "Point")
            .filter((feature: GeoJSON.Feature) => variant === "day" || selectedLabels.includes(String(feature.properties?.title)))
            .forEach((feature: GeoJSON.Feature<GeoJSON.Point>) => {
              const marker = document.createElement("div");
              marker.className = "memory-marker";
              marker.setAttribute("aria-label", String(feature.properties?.title ?? "Místo na cestě"));
              const dot = document.createElement("span");
              const label = document.createElement("strong");
              label.textContent = String(feature.properties?.title ?? "");
              marker.append(dot, label);
              new maplibre.Marker({ element: marker, anchor: "left" })
                .setLngLat(feature.geometry.coordinates)
                .addTo(map);
            });

          const coordinates = geojson.features.flatMap((feature: GeoJSON.Feature) => {
            if (feature.geometry.type === "Point") return [feature.geometry.coordinates];
            if (feature.geometry.type === "LineString") return feature.geometry.coordinates;
            return [];
          }) as [number, number][];
          if (coordinates.length) {
            const bounds = coordinates.reduce(
              (current, coordinate) => current.extend(coordinate),
              new maplibre.LngLatBounds(coordinates[0], coordinates[0]),
            );
            map.fitBounds(bounds, {
              padding: variant === "journey" ? 56 : 44,
              duration: 0,
              maxZoom: variant === "journey" ? 6 : 11,
            });
          }
        });
      })
      .catch(() => setFailed(true));

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [dataUrl, variant]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focus || !map.loaded()) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : 900;
    if (focus === "fushimi") map.easeTo({ center: [135.7727, 34.968], zoom: 12.8, duration });
    if (focus === "osaka") map.easeTo({ center: [135.5033, 34.669], zoom: 13, duration });
    if (focus === "transition") {
      map.fitBounds([[135.49, 34.65], [135.79, 35.04]], { padding: 54, duration });
    }
  }, [focus]);

  return (
    <div className={`memoir-map memoir-map--${variant}`}>
      <div ref={containerRef} className="memoir-map__canvas" aria-label="Interaktivní mapa cesty" />
      {failed && (
        <div className="map-fallback" role="status">
          <span className="map-fallback__route" aria-hidden="true" />
          <p>Mapa se teď nemohla načíst. Příběh i trasa zůstávají dostupné níže.</p>
        </div>
      )}
    </div>
  );
}
