"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import styles from "./prototype-d.module.css";

type MapKind = "fushimi" | "transition";

const configs = {
  fushimi: {
    data: "/geo/prototype-d-fushimi.geojson",
    label: "OUR WALK · FUSHIMI INARI",
    title: "Ty jo, my jsme fakt šli až sem.",
    note: "Zaznamenaná část skutečné GPS stopy. Nezachycenou odbočku k vodopádu nedokreslujeme.",
  },
  transition: {
    data: "/geo/prototype-d-kyoto-osaka.geojson",
    label: "KYOTO → OSAKA",
    title: "Z posvátné hory do neonového města.",
    note: "Orientační mapa založená na spolehlivých koncových bodech, ne tvrzená GPS trasa vlaku.",
  },
};

async function loadMapData(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Map data returned ${response.status}`);
  const data = await response.json();
  if (data.type !== "FeatureCollection" || !Array.isArray(data.features)) {
    throw new Error("Invalid map data");
  }
  return data;
}

function addBasemap(L: typeof import("leaflet"), map: import("leaflet").Map, onReady: () => void, onFailure: () => void) {
  let loadedTiles = 0;
  return L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 19,
  })
    .on("loading", () => { loadedTiles = 0; })
    .on("tileload", () => { loadedTiles += 1; onReady(); })
    .on("load", () => { if (loadedTiles === 0) onFailure(); })
    .addTo(map);
}

export function EditorialMap({ kind, onExplore }: { kind: MapKind; onExplore: (kind: MapKind) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const config = configs[kind];

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let cancelled = false;
    const controller = new AbortController();
    setReady(false);
    setFailed(false);
    Promise.all([import("leaflet"), loadMapData(config.data, controller.signal)])
      .then(([leafletModule, data]) => {
        if (cancelled || !containerRef.current) return;
        const L = leafletModule.default;
        const map = L.map(containerRef.current, {
          zoomControl: false,
          attributionControl: true,
          dragging: false,
          scrollWheelZoom: false,
          doubleClickZoom: false,
          boxZoom: false,
          keyboard: false,
          tapHold: false,
        });
        mapRef.current = map;
        addBasemap(L, map, () => { setReady(true); setFailed(false); }, () => setFailed(true));
        const layer = L.geoJSON(data, {
          style: { color: "#b9422f", weight: 4, opacity: 0.95 },
          pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
            radius: 7,
            fillColor: "#b9422f",
            fillOpacity: 1,
            color: "#fffaf0",
            weight: 3,
          }).bindTooltip(String(feature.properties?.title ?? ""), { permanent: true, direction: "top" }),
        }).addTo(map);
        const bounds = layer.getBounds();
        if (bounds.isValid()) map.fitBounds(bounds.pad(kind === "fushimi" ? 0.18 : 0.08), { animate: false });
      })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => {
      cancelled = true;
      controller.abort();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [config.data, kind]);

  return (
    <section className={styles.editorialMap} aria-label={config.label}>
      <div className={styles.mapCopy}>
        <span>{config.label}</span>
        <h3>{config.title}</h3>
        <p>{config.note}</p>
      </div>
      <div className={styles.mapStage}>
        <div ref={containerRef} className={styles.mapCanvas} aria-hidden="true" />
        {!ready && !failed && <div className={styles.mapStatus}>Načítám mapu…</div>}
        {failed && <div className={styles.mapStatus} role="status">Mapu se nepodařilo načíst. Zkontrolujte připojení; ve čtení můžete pokračovat.</div>}
        <button type="button" className={styles.mapOpen} onClick={() => onExplore(kind)}>Otevřít interaktivní mapu <span>↗</span></button>
      </div>
    </section>
  );
}

export function ExploreMap({ kind, onClose }: { kind: MapKind; onClose: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const config = configs[kind];

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;
    const controller = new AbortController();
    setReady(false);
    setFailed(false);
    Promise.all([import("leaflet"), loadMapData(config.data, controller.signal)]).then(([leafletModule, data]) => {
      if (cancelled || !containerRef.current) return;
      const L = leafletModule.default;
      const map = L.map(containerRef.current, { zoomControl: true, attributionControl: true });
      mapRef.current = map;
      addBasemap(L, map, () => { setReady(true); setFailed(false); }, () => setFailed(true));
      const layer = L.geoJSON(data, {
        style: { color: "#c44731", weight: 5, opacity: 0.98 },
        pointToLayer: (feature, latlng) => L.circleMarker(latlng, { radius: 8, fillColor: "#c44731", fillOpacity: 1, color: "#fff", weight: 3 }).bindPopup(String(feature.properties?.title ?? "")),
      }).addTo(map);
      const bounds = layer.getBounds();
      if (bounds.isValid()) map.fitBounds(bounds.pad(0.14));
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; controller.abort(); mapRef.current?.remove(); mapRef.current = null; };
  }, [config.data]);

  return <div className={styles.mapOverlay} role="dialog" aria-modal="true" aria-label={`Interaktivní mapa: ${config.label}`}>
    <header><div><span>{config.label}</span><strong>{config.title}</strong></div><button type="button" onClick={onClose} aria-label="Zavřít mapu">×</button></header>
    <div className={styles.exploreStage}>
      <div ref={containerRef} className={styles.exploreCanvas} />
      {!ready && !failed && <div className={styles.mapStatus} role="status">Načítám mapu…</div>}
      {failed && <div className={styles.mapStatus} role="status">Mapu se nepodařilo načíst. Zkontrolujte připojení; tlačítkem × se vrátíte do příběhu.</div>}
    </div>
    <p>{config.note}</p>
  </div>;
}
