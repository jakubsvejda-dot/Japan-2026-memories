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
  const routeCanvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = routeCanvasRef.current;
    if (!canvas) return;
    let cancelled = false;

    const draw = async () => {
      const geojson = await fetch(dataUrl).then((response) => response.json());
      if (cancelled || !routeCanvasRef.current) return;
      const target = routeCanvasRef.current;
      const rect = target.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      target.width = Math.max(1, Math.round(rect.width * ratio));
      target.height = Math.max(1, Math.round(rect.height * ratio));
      const context = target.getContext("2d");
      if (!context) return;
      context.scale(ratio, ratio);

      const routeFeatures = geojson.features.filter(
        (feature: GeoJSON.Feature) =>
          feature.geometry.type === "LineString" &&
          (variant !== "journey" || feature.properties?.kind !== "flight"),
      ) as GeoJSON.Feature<GeoJSON.LineString>[];
      const pointFeatures = geojson.features.filter(
        (feature: GeoJSON.Feature) => feature.geometry.type === "Point",
      ) as GeoJSON.Feature<GeoJSON.Point>[];
      const allCoordinates = routeFeatures.flatMap((feature) => feature.geometry.coordinates);
      if (!allCoordinates.length) return;

      let minLon = Math.min(...allCoordinates.map(([lon]) => lon));
      let maxLon = Math.max(...allCoordinates.map(([lon]) => lon));
      let minLat = Math.min(...allCoordinates.map(([, lat]) => lat));
      let maxLat = Math.max(...allCoordinates.map(([, lat]) => lat));

      if (focus === "fushimi") {
        [minLon, maxLon, minLat, maxLat] = [135.748, 135.795, 34.948, 34.989];
      }
      if (focus === "osaka") {
        [minLon, maxLon, minLat, maxLat] = [135.485, 135.525, 34.65, 34.69];
      }

      const lonPad = Math.max((maxLon - minLon) * 0.12, 0.01);
      const latPad = Math.max((maxLat - minLat) * 0.14, 0.01);
      minLon -= lonPad;
      maxLon += lonPad;
      minLat -= latPad;
      maxLat += latPad;

      const width = rect.width;
      const height = rect.height;
      const project = ([lon, lat]: number[]) => [
        ((lon - minLon) / (maxLon - minLon)) * width,
        height - ((lat - minLat) / (maxLat - minLat)) * height,
      ] as const;

      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(225, 228, 221, 0.93)";
      context.fillRect(0, 0, width, height);
      context.strokeStyle = "rgba(23, 33, 29, 0.075)";
      context.lineWidth = 1;
      for (let index = 1; index < 6; index += 1) {
        context.beginPath();
        context.moveTo((width / 6) * index, 0);
        context.lineTo((width / 6) * index, height);
        context.stroke();
      }
      for (let index = 1; index < 5; index += 1) {
        context.beginPath();
        context.moveTo(0, (height / 5) * index);
        context.lineTo(width, (height / 5) * index);
        context.stroke();
      }

      const drawRoutes = (color: string, lineWidth: number) => {
        context.strokeStyle = color;
        context.lineWidth = lineWidth;
        context.lineJoin = "round";
        context.lineCap = "round";
        routeFeatures.forEach((feature) => {
          context.beginPath();
          feature.geometry.coordinates.forEach((coordinate, index) => {
            const [x, y] = project(coordinate);
            if (index === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          });
          context.stroke();
        });
      };
      drawRoutes("rgba(247, 243, 234, 0.98)", variant === "journey" ? 9 : 12);
      drawRoutes(variant === "rail" ? "#202c36" : "#c6432a", variant === "journey" ? 3 : 5);

      const visibleLabels = variant === "day"
        ? pointFeatures
        : pointFeatures.filter((feature) => [
            "Kyoto",
            "Fushimi Inari",
            "Osaka Dotonbori",
            "Miyajima / Hatsukaichi",
            "Naoshima",
            "Himeji castle",
          ].includes(String(feature.properties?.title)));

      context.font = "600 11px ui-sans-serif, system-ui, sans-serif";
      visibleLabels.forEach((feature) => {
        const [x, y] = project(feature.geometry.coordinates);
        if (x < -20 || x > width + 20 || y < -20 || y > height + 20) return;
        context.beginPath();
        context.fillStyle = "#c6432a";
        context.arc(x, y, 6, 0, Math.PI * 2);
        context.fill();
        context.lineWidth = 2;
        context.strokeStyle = "#f7f3ea";
        context.stroke();
        const label = String(feature.properties?.title ?? "");
        const textWidth = context.measureText(label).width;
        context.fillStyle = "rgba(247, 243, 234, 0.94)";
        context.fillRect(x + 10, y - 12, textWidth + 12, 22);
        context.fillStyle = "#17211d";
        context.fillText(label, x + 16, y + 4);
      });

      context.fillStyle = "rgba(23, 33, 29, 0.52)";
      context.font = "700 10px ui-sans-serif, system-ui, sans-serif";
      context.fillText(
        variant === "rail" ? "CONFIRMED JOURNEY LEGS" : variant === "journey" ? "JAPAN · RECORDED STEPS" : "27 JULY · ACTUAL GPS TRACK",
        18,
        26,
      );
    };

    draw().catch(() => setFailed(true));
    const observer = new ResizeObserver(() => draw().catch(() => undefined));
    observer.observe(canvas);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [dataUrl, focus, variant]);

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
                .setLngLat([feature.geometry.coordinates[0], feature.geometry.coordinates[1]])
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
      <canvas ref={routeCanvasRef} className="memoir-map__route-overlay" aria-hidden="true" />
      {failed && (
        <div className="map-fallback" role="status">
          <span className="map-fallback__route" aria-hidden="true" />
          <p>Mapa se teď nemohla načíst. Příběh i trasa zůstávají dostupné níže.</p>
        </div>
      )}
    </div>
  );
}
