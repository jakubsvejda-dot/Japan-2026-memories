# Design notes — prototype v0.1

## Concept

The visual idea is **one day, two densities**.

Fushimi Inari is expressed through vertical repetition, warm vermilion, large pauses and photographs that are allowed to stand alone. Osaka keeps the same typography and spacing logic but compresses the grid, darkens the field and lets photographs collide more energetically. The transition is geographic and editorial rather than a decorative page animation.

Home begins with the three travelers, not a destination checklist. Journey remains visually dominant; Place and Moment appear as deeper lenses into the same trip.

## Typography

- Editorial serif: Iowan Old Style / Palatino / Georgia fallback stack.
- Interface sans: system UI stack for fast, offline-capable loading.
- Large titles establish chapters, while body copy remains conservative enough for an iPhone.
- Japanese text appears only where it names a real place or concept.

No remote font request is required for the first render. The precise production typeface pairing remains open.

## Layout and spacing

- A 1240 px editorial shell on desktop.
- Generous section rhythm rather than repeated cards.
- Horizontal chapter rail on small screens.
- Desktop map stories use a sticky map beside scrolling narrative stages.
- Mobile turns the map into a full-width inline moment and keeps the reading column dominant.
- Safe-area padding is applied to the first and last screen edges.

## Photography

Photography is treated as evidence and pacing, not decoration:

- family portrait for emotional entry;
- portrait/landscape duet for presence and context;
- full-bleed torii detail for repetition;
- dense Osaka collage for the shift in energy;
- no repeated generic photo-card component.

All photos are temporary candidates from Polarsteps. Crops and prominence test the product language, not final curation.

## Map language

- MapLibre GL JS and a low-noise vector basemap.
- Vermilion route with a warm paper casing.
- Sparse authored labels instead of default markers.
- International flight is visually secondary and dashed.
- The 27 July story moves between Fushimi, the intercity relationship and Dotonbori as the reader progresses.
- Shinkansen lines are schematic and labeled as such.

The eventual offline stack may use PMTiles and a fully owned basemap style; this prototype intentionally does not solve that infrastructure yet.

## Motion

Motion is limited to:

- one gentle hero-image settle;
- map camera movement triggered by narrative stage;
- subtle image zoom on interactive chapter cards.

All motion collapses under `prefers-reduced-motion`.

## Intentional experiments

1. Can an embedded Place story add factual depth without leaving the day?
2. Does a reusable standalone Place still feel connected when opened directly?
3. Can the same system hold quiet Kyoto and intense Osaka?
4. Does scroll-led map focus clarify the transition rather than perform it?
5. Can a cross-trip Moment be meaningful with sparse, verified evidence?

## Not final

- typography licensing and final font files;
- final media selection, crops and captions;
- exact chapter boundaries;
- map provider and offline delivery architecture;
- navigation labels and mobile menu behavior;
- final route segmentation by transport type;
- final personal narrative voice;
- social preview card treatment;
- hosting target and GitHub Pages base-path strategy.
