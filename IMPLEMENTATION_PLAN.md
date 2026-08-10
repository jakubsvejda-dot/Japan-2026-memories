# Implementation plan — vertical slice

1. Transform the Japan-only Polarsteps export into application-owned GeoJSON: a whole-journey overview, the actual 27 July route, and a schematic set of confirmed Shinkansen legs.
2. Curate a small temporary set of Polarsteps photographs and resize them for responsive web delivery. The raw export remains untouched.
3. Build four connected editorial surfaces: Home, the 27 July day story, the reusable Fushimi Inari Place story, and the cross-trip Shinkansen Moment.
4. Integrate MapLibre maps with a restrained basemap, authored route styling, graceful fallback, and scroll-led camera changes on the reference day.
5. Add installable PWA basics, mobile safe-area behavior, reduced-motion handling, and offline caching for the application shell.
6. Validate the production build and document design decisions, data provenance, and unresolved content gaps.
