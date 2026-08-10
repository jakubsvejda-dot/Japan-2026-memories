# Content gaps — do not invent

## Reference day · 27 July

- The GPS track and Steps confirm Fushimi Inari at 12:07 and Osaka Dotonbori at 19:36 local time.
- The sources do not contain a written first-person recollection of heat, tiredness, conversations, specific reactions, food names, or why particular photographs were taken.
- The exact sequence within the Fushimi Inari complex is not named in the export beyond the recorded track and photographs.
- The exact rail services and transfer details between Kyoto, Fushimi Inari and Osaka are intentionally omitted.
- The meat photograph in Dotonbori is shown as visual evidence only; restaurant, dish and personal assessment remain unverified.

## Place · Fushimi Inari

- Factual copy uses official shrine and JNTO sources; it does not claim which facts the travelers knew during the visit.
- The prototype does not claim that the family completed the full Mount Inari circuit.
- A later version should connect specific GPS points and photographs to named sub-sites only after verification.

## Moment · Shinkansen

- Confirmed journey structure supports Tokyo → Kyoto, movement west from Osaka, and Himeji → Tokyo.
- Exact train names, seat classes, departure times and which western sub-legs used Shinkansen are not established here.
- No personal reactions to quietness, punctuality, station rituals or views are presented as fact; those need recollection or photo/chat evidence.
- The map connects confirmed journey anchors schematically and does not claim exact track alignment.

## Source contradiction / interpretation

- `trip.json` stores `timezone_id` as `Europe/Prague`, while the reference-day acceptance criteria and Japanese place timestamps are expressed in Japan local time. The importer therefore segments the location stream explicitly using `Asia/Tokyo` and records that choice in GeoJSON metadata.
- The Polarsteps location stream contains dates just outside the stated 20 July–5 August trip window. Those points are retained only in the untouched source and are not used by the prototype.

## Needed next

1. A short first-person recollection of 27 July from each traveler.
2. Confirmation of what was eaten in Dotonbori and whether it belongs in this day story.
3. Exact Shinkansen legs plus any train/interior/window photographs from the full library.
4. Final photo/video curation from the complete media archive.
5. Captions that identify people, locations and sequence with confidence.
6. Decision on GitHub Pages versus another static/edge host before adding deployment automation.
