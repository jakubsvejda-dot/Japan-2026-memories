# Japan 2026 Memories

## 27 July editorial experiment

Open `/editorial-july27` to compare three mobile-first treatments of the same day:

- **A — Storyboard:** scene-led digital memoir with conversational rhythm and a distinct place-story deepening.
- **B — Photo essay:** a faster, more visual sequence with short fragments and photographic momentum.
- **C — Travelogue:** continuous, book-like personal prose with photographs as pauses.

Run locally with `pnpm dev`. The experiment uses only supplied photographs, includes no map implementation, and is intentionally isolated from the navigation and visual language of the earlier prototype.

## Editorial Prototype D

Open `/editorial-d` for the prose-forward mobile reading experiment spanning the end of 26 July, the full 27 July story and the beginning of 28 July. It includes fullscreen photographs, optional Fushimi/Osaka/Dotonbori depth, real Leaflet/OpenStreetMap experiences and scroll-position-safe detours. See `PROTOTYPE_D_NOTES.md` for scope and map limitations.

First working vertical slice of a personal PWA conceived as an interactive travel memoir rather than a trip planner.

The prototype contains:

- a real Home for the future journey;
- one editorial day: 27 July 2026, Kyoto → Fushimi Inari → Osaka / Dotonbori;
- one reusable Place story: Fushimi Inari Taisha;
- one cross-trip Moment: Shinkansen;
- three map scales driven by application-owned GeoJSON;
- installable PWA basics and a small offline application shell.

## Run locally

Requirements: Node.js 22.13+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open the local URL printed by the development server.

Production build:

```bash
pnpm build
pnpm start
```

## Structure

```text
app/
  components/              shared navigation, maps and map scrollytelling
  data/memories.ts         prototype-owned editorial data
  journey/2026-07-27/      reference day
  places/fushimi-inari/    reusable Place story
  moments/shinkansen/      cross-trip Moment
public/
  geo/                     generated, app-owned GeoJSON
  media/                   temporary optimized Polarsteps photography
  icons/                   PWA icons
scripts/
  import-polarsteps.mjs    reproducible import/preprocessing step
```

## Maps

Maps use MapLibre GL JS with the restrained OpenFreeMap Positron vector style. The application adds its own route hierarchy, colors, labels and camera behavior. If WebGL or the remote basemap is unavailable, map areas provide a readable fallback and the story remains usable.

The basemap is deliberately not cached for offline use in this prototype. That decision belongs to the later PMTiles/offline architecture.

## Polarsteps transformation

The raw archive is never read at runtime and was not copied into this repository.

The importer performs this flow:

```text
Japan locations.json
→ normalize lon/lat/timestamp
→ sort by timestamp
→ convert to Asia/Tokyo local date
→ select 2026-07-27
→ discard invalid coordinates
→ simplify with Douglas–Peucker
→ add recorded Steps as named stops
→ write application-owned GeoJSON
```

Run it against an extracted Japan trip:

```bash
node scripts/import-polarsteps.mjs \
  --trip /path/to/trip/japan_27049769/trip.json \
  --locations /path/to/trip/japan_27049769/locations.json \
  --out public/geo
```

`public/geo/2026-07-27.geojson` records both raw and simplified point counts in its metadata. No obvious GPS spike was found in the selected day, so only invalid-coordinate filtering and geometric simplification were necessary.

The whole-journey view uses recorded Japan Steps in timestamp order. International flight and ground travel are separate features. The Shinkansen map is explicitly marked as schematic between confirmed journey anchors; it is not presented as exact railway alignment.

## Photography

`public/media/` contains a small, renamed and resized WebP selection from the Japan Polarsteps export. These images are temporary editorial assets for testing rhythm, crop, density and contrast. The original export remains untouched outside the repository.

## PWA and deployment

The manifest, icons and service worker live in `public/`. The service worker caches only the core application shell and same-origin resources as they are used; it does not eagerly cache the full media library or map tiles.

The production bundle is Cloudflare Worker-compatible and contains no backend or persistent storage. A GitHub Pages workflow is intentionally deferred until the final hosting target and repository base path are confirmed.

See [DESIGN_NOTES.md](./DESIGN_NOTES.md) and [CONTENT_GAPS.md](./CONTENT_GAPS.md) before treating prototype decisions as final.
