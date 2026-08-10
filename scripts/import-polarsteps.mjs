import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((pairs, value, index, values) => {
    if (value.startsWith("--")) pairs.push([value.slice(2), values[index + 1]]);
    return pairs;
  }, []),
);

if (!args.trip || !args.locations) {
  console.error("Usage: node scripts/import-polarsteps.mjs --trip <trip.json> --locations <locations.json> [--out public/geo]");
  process.exit(1);
}

const outputDir = resolve(args.out ?? "public/geo");
const trip = JSON.parse(await readFile(resolve(args.trip), "utf8"));
const locationFile = JSON.parse(await readFile(resolve(args.locations), "utf8"));
const rawLocations = locationFile.locations ?? [];
const steps = trip.all_steps ?? [];

const toLocalDate = (seconds) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(seconds * 1000));
  const part = (type) => parts.find((item) => item.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
};

const normalize = (point) => ({
  coordinates: [Number(point.lon), Number(point.lat)],
  time: Number(point.time),
  localDate: toLocalDate(Number(point.time)),
});

const valid = (point) =>
  Number.isFinite(point.time) &&
  point.coordinates.every(Number.isFinite) &&
  point.coordinates[0] >= -180 &&
  point.coordinates[0] <= 180 &&
  point.coordinates[1] >= -90 &&
  point.coordinates[1] <= 90;

const distanceToSegment = (point, start, end) => {
  const [x, y] = point;
  const [x1, y1] = start;
  const [x2, y2] = end;
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (dx === 0 && dy === 0) return Math.hypot(x - x1, y - y1);
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
};

const simplify = (coordinates, tolerance) => {
  if (coordinates.length <= 2) return coordinates;
  let maxDistance = 0;
  let index = 0;
  for (let i = 1; i < coordinates.length - 1; i += 1) {
    const distance = distanceToSegment(coordinates[i], coordinates[0], coordinates.at(-1));
    if (distance > maxDistance) {
      index = i;
      maxDistance = distance;
    }
  }
  if (maxDistance <= tolerance) return [coordinates[0], coordinates.at(-1)];
  return [
    ...simplify(coordinates.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplify(coordinates.slice(index), tolerance),
  ];
};

const points = rawLocations.map(normalize).filter(valid).sort((a, b) => a.time - b.time);
const dayPoints = points.filter((point) => point.localDate === "2026-07-27");
const dayCoordinates = simplify(dayPoints.map((point) => point.coordinates), 0.00045);

const dayStops = steps
  .filter((step) => toLocalDate(step.start_time) === "2026-07-27")
  .map((step) => ({
    type: "Feature",
    properties: {
      kind: "stop",
      title: step.display_name,
      time: new Intl.DateTimeFormat("cs-CZ", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(step.start_time * 1000)),
    },
    geometry: { type: "Point", coordinates: [step.location.lon, step.location.lat] },
  }));

const dayGeoJson = {
  type: "FeatureCollection",
  metadata: {
    source: "Polarsteps Japan export trip/japan_27049769",
    localDate: "2026-07-27",
    timezone: "Asia/Tokyo",
    rawPointCount: dayPoints.length,
    simplifiedPointCount: dayCoordinates.length,
    transformation: "normalized, sorted by timestamp, segmented by Japanese local date, invalid coordinates removed, Douglas–Peucker simplified",
  },
  features: [
    {
      type: "Feature",
      properties: { kind: "route", title: "Kjóto → Fušimi Inari → Ósaka" },
      geometry: { type: "LineString", coordinates: dayCoordinates },
    },
    ...dayStops,
  ],
};

const japanSteps = steps.filter(
  (step) => step.location?.country_code === "JP" && Number.isFinite(step.location.lat) && Number.isFinite(step.location.lon),
);
const journeyCoordinates = japanSteps.map((step) => [step.location.lon, step.location.lat]);
const journeyGeoJson = {
  type: "FeatureCollection",
  metadata: {
    source: "Polarsteps Japan export trip/japan_27049769",
    transformation: "Japan-only recorded Steps ordered by timestamp; international flight shown separately from ground journey",
  },
  features: [
    {
      type: "Feature",
      properties: { kind: "ground-route", title: "Cesta Japonskem" },
      geometry: { type: "LineString", coordinates: journeyCoordinates },
    },
    {
      type: "Feature",
      properties: { kind: "flight", title: "Praha → Dubaj → Narita" },
      geometry: {
        type: "LineString",
        coordinates: steps.slice(1, 4).map((step) => [step.location.lon, step.location.lat]),
      },
    },
    ...japanSteps.map((step) => ({
      type: "Feature",
      properties: { kind: "place", title: step.display_name, date: toLocalDate(step.start_time) },
      geometry: { type: "Point", coordinates: [step.location.lon, step.location.lat] },
    })),
  ],
};

const byName = (name) => japanSteps.find((step) => step.display_name === name)?.location;
const lineFrom = (names, title) => ({
  type: "Feature",
  properties: { kind: "rail", title, accuracy: "schematic between recorded Polarsteps anchors" },
  geometry: {
    type: "LineString",
    coordinates: names.map(byName).filter(Boolean).map((location) => [location.lon, location.lat]),
  },
});
const shinkansenGeoJson = {
  type: "FeatureCollection",
  metadata: {
    source: "Confirmed journey legs from the memory source of truth and recorded Polarsteps anchors",
    accuracy: "schematic; not a railway alignment",
  },
  features: [
    lineFrom(["Shibuya", "Kyoto"], "Tokio → Kjóto · 24. 7."),
    lineFrom(["Osaka at night", "Miyajima / Hatsukaichi"], "Ósaka → Mijadžima · 30. 7."),
    lineFrom(["Naoshima - Chichu Art Museum", "Himeji castle", "Tokyo - lunch at Sushi Edomaru Asakusa"], "Naošima → Himedži → Tokio · 3. 8."),
  ],
};

await mkdir(outputDir, { recursive: true });
await Promise.all([
  writeFile(resolve(outputDir, "2026-07-27.geojson"), JSON.stringify(dayGeoJson, null, 2)),
  writeFile(resolve(outputDir, "journey.geojson"), JSON.stringify(journeyGeoJson, null, 2)),
  writeFile(resolve(outputDir, "shinkansen.geojson"), JSON.stringify(shinkansenGeoJson, null, 2)),
]);

console.log(`Wrote GeoJSON to ${outputDir}`);
