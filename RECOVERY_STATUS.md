# Kontrola a obnova Japan 2026 Memories

Stav ověřen 29. prosince 2026.

## Co se zachovalo

- Původní průvodce: https://github.com/jakubsvejda-dot/Japan-2026-guide
- Vzpomínková aplikace: https://github.com/jakubsvejda-dot/Japan-2026-memories
- Původní lokální repozitář: `/Users/jakubsvejda/Documents/GitHub/Japan-2026-memories`.
- Nejnovější nalezený původní commit: `aa32477b8b1f41ab13f0b85f4d9acb3e5dc021e4`, 30. srpna 2026, `Add editorial prototype D reading flow`.
- Původní lokální repozitář má čistý pracovní strom. Soubory prototypu D odpovídají také nalezené rozpracované kopii `Japan-prototype-d`.

Poslední návrh obsahuje konec 26. července, příběh 27. července (Kyoto → Fushimi Inari → Osaka) a začátek 28. července. Je na cestě `/editorial-d`; přímý vstup do hlavního dne je `/editorial-d#july-27`. Zachovaly se fotografie, GeoJSON mapy i detailní vrstvy míst a prohlížeč fotografií.

## Proč jsou dostupné verze rozdílné

| Umístění | Nejnovější zjištěná verze |
| --- | --- |
| GitHub, větev main (ověřeno v prohlížeči) | `0cb7ed6`, 10. srpna 2026 |
| Poslední uložená verze Sites, číslo 5 | `1e517a6`, 13. srpna 2026 |
| Původní lokální main | `aa32477`, 30. srpna 2026 |

Publikovaná úvodní stránka se načítá na https://japan-2026-memories.jakub-svejda.chatgpt.site. Publikovaná cesta `/editorial-d` vrací `Not Found`. Srpnový prototyp D tedy není v poslední uložené verzi Sites ani na GitHubu. To odpovídá nedokončené synchronizaci/publikaci; přesný okamžik přerušení spojení nelze z těchto údajů určit.

## Pracovní kopie pro pokračování

Kontrola a opravy proběhly v tomto samostatném repozitáři:

`/Users/jakubsvejda/Documents/Codex/2026-12-28/new-chat-2/work/Japan-2026-memories`

Větev: `codex/recover-editorial-d`. Původní repozitáře ani publikace se neměnily. Kopie obsahuje celou původní historii a původní GitHub remote.

Opravy:

- Leaflet používá podporovanou volbu `tapHold`.
- MapLibre dostává souřadnice jako dvojici délka/šířka.
- Mapy kontrolují HTTP chyby a základní strukturu dat, ruší požadavky při zavření a ošetřují chyby i v celoobrazovkové mapě.
- Nedostupný podklad mapy má chybové hlášení; mapa se neoznačí za načtenou pouze kvůli dokončení inicializace Leafletu.
- Staré testy prázdné šablony nahradily kontroly skutečných stránek, přibalených fotografií a dalších souborů, mapových dat a neexistující cesty.

## Ověření a omezení

- Produkční sestavení přes Vinext: **prošlo**, včetně `/editorial-d`.
- Testy produkčního Workeru volaného přímo v Node: **8/8 prošlo**. Pokrývají šest stránek, existenci odkazovaných assetů v sestavení (včetně 28 fotografií hlavního příběhu D), mapová data a odpověď 404.
- `git diff --check`: **prošlo**.
- TypeScript: původní dvě chyby v aplikačních mapách jsou opravené. Celková kontrola stále hlásí tři chybějící typy prostředí Cloudflare (`cloudflare:workers`, `Fetcher`, `D1Database`) v původních souborech `db/index.ts` a `worker/index.ts`. Generování typů přes Wrangler blokuje zákaz otevření lokálního socketu v tomto prostředí.
- Lokální HTTP server nelze spustit: prostředí odmítá naslouchání na `127.0.0.1` chybou `EPERM`. Klikání, posouvání, zoom fotografií a mapy po těchto opravách tedy nebyly ověřeny v prohlížeči.
- Git přes terminál nemá přístup k DNS GitHubu. Nic nebylo pushnuto ani nasazeno. Online stav GitHubu byl ověřen přes prohlížeč a metadata publikace přes Sites.

Na počítači nebyl Node na běžném PATH; pro kontroly byl použit dostupný Node 24.24.0 z runtime Codexu. Projekt uvádí Node 22.13+ a pnpm. Na běžném vývojovém prostředí lze použít `pnpm dev`, `pnpm build` a `pnpm test` podle README. Před publikací zbývá vyzkoušet interakce v prohlížeči, vygenerovat typy Cloudflare a synchronizovat ověřenou větev s cílovým repozitářem a hostingem.

## Pokus o publikaci (29. prosince 2026)

- Ověřen stávající veřejný Site a vlastnictví; publikační cíl se nemění.
- Získán přístup ke zdrojovému repozitáři hostingu a spuštěn standardní otevírací postup. Připojení selhalo před zápisem do vzdáleného repozitáře: terminál nedokáže přeložit `git.chatgpt-team.site`.
- Připraven lokální archiv `outputs/japan-memories-site.tar.gz` z aktuálního sestavení. Je to příprava, nikoli nová publikovaná verze.
- Aktuální commit oprav: `381bcfe2bc49c90d6229f8828b56b70112c040dd`. Dokumentace tohoto pokusu se přidává následným commitem.
- Po povolení síťového přístupu obnovit krátkodobé přihlašovací údaje Sites, spustit otevření zdrojů přes site-workflow, zkontrolovat případné vzdálené změny a připravit aktuální sestavení. Následně synchronizovat zdroje, uložit novou verzi a nasadit ji ke stávajícímu veřejnému publiku. Použít stejný `project_id`.
- Po nasazení otevřít `/editorial-d#july-27` a ověřit prohlížeč fotografií, detaily míst, návrat do příběhu a celoobrazovkové mapy. Původní appka průvodce zůstává mimo tento postup.
