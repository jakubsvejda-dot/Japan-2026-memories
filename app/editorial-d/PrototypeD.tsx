"use client";

import { useEffect, useRef, useState } from "react";
import { EditorialMap, ExploreMap } from "./EditorialMap";
import styles from "./prototype-d.module.css";

type DetailId = "fushimi" | "osaka" | "dotonbori";
type MapKind = "fushimi" | "transition";
type Shape = "portrait" | "landscape";
type Photo = { id: string; src: string; alt: string; caption?: string; place: string; shape: Shape; group: string };

const p = (id: string) => `/prototype-d/${id}.jpg?v=1`;
const photos: Record<string, Photo> = {
  familyFushimi: { id: "familyFushimi", src: p("IMG_4503"), alt: "Táta, Filip a Nelča spolu mezi torii ve Fushimi Inari", caption: "Tři z nás mezi branami, které tehdy vypadaly, že snad nikdy neskončí.", place: "Fushimi Inari, Kyoto", shape: "landscape", group: "fushimi" },
  locker: { id: "locker", src: p("IMG_4493"), alt: "Tři zavazadla uložená v japonské nádražní skříňce", caption: "Všechny tři kufry se tam s trochou dobré vůle vešly.", place: "Kyoto", shape: "portrait", group: "morning" },
  stall: { id: "stall", src: p("IMG_4494"), alt: "Stánky s dobrotami cestou ke svatyni", place: "Fushimi Inari, Kyoto", shape: "portrait", group: "morning" },
  strawberry: { id: "strawberry", src: p("IMG_4496"), alt: "Filip s jahodami v cukrové krustě", caption: "Jahody v cukrové krustě. No… zvláštní. 😂", place: "Fushimi Inari, Kyoto", shape: "portrait", group: "morning" },
  gate: { id: "gate", src: p("IMG_4499"), alt: "Vstupní prostor svatyně a první velká torii", place: "Fushimi Inari, Kyoto", shape: "portrait", group: "fushimi" },
  tunnel: { id: "tunnel", src: p("IMG_4501"), alt: "Nelča v hustém tunelu oranžových torii", place: "Fushimi Inari, Kyoto", shape: "portrait", group: "fushimi" },
  higher: { id: "higher", src: p("IMG_4528"), alt: "Cesta vzhůru mezi torii a zelení", place: "Inariyama, Kyoto", shape: "portrait", group: "fushimi" },
  quiet: { id: "quiet", src: p("IMG_4530"), alt: "Nelča ve vyšší a klidnější části cesty", caption: "Čím výš jsme šli, tím méně lidí kolem nás bylo.", place: "Inariyama, Kyoto", shape: "portrait", group: "fushimi" },
  fox: { id: "fox", src: p("supplement_fox_context"), alt: "Kamenná liška v prostoru svatyně", place: "Inariyama, Kyoto", shape: "portrait", group: "symbols" },
  foxClose: { id: "foxClose", src: p("supplement_fox_closeup"), alt: "Detail kamenné lišky, posla Inari", place: "Inariyama, Kyoto", shape: "portrait", group: "symbols" },
  otsuka: { id: "otsuka", src: p("supplement_otsuka_stones"), alt: "Kamenné votivní monumenty ōtsuka mezi stromy", place: "Inariyama, Kyoto", shape: "portrait", group: "symbols" },
  altar: { id: "altar", src: p("IMG_4541"), alt: "Malý oltář v hornější části hory Inari", place: "Inariyama, Kyoto", shape: "portrait", group: "symbols" },
  stairs: { id: "stairs", src: p("supplement_waterfall_detour_nelca_stairs"), alt: "Nelča stoupá po lesních schodech při odbočce k vodopádu", caption: "Vodopád jsme neviděli. Schodů jsme si ale přidali dost.", place: "Inariyama, Kyoto", shape: "portrait", group: "upper" },
  upper: { id: "upper", src: p("supplement_upper_mountain_stone_torii"), alt: "Tichá horní část Inariyamy s kamenným torii a svatyní", place: "Inariyama, Kyoto", shape: "portrait", group: "upper" },
  dessert: { id: "dessert", src: p("IMG_4561"), alt: "Dezert z oběda po výstupu", caption: "Jídlo si nepamatuju. Dezert máme vyfocený.", place: "Kyoto", shape: "portrait", group: "lunch" },
  crab: { id: "crab", src: p("IMG_4562"), alt: "Stánek s grilovanými krabími nohami", place: "Kyoto", shape: "portrait", group: "lunch" },
  luggage: { id: "luggage", src: p("IMG_4563"), alt: "Filip se zavazadly na nádraží", place: "Kyoto", shape: "portrait", group: "transfer" },
  train: { id: "train", src: p("IMG_4564"), alt: "Táta s Nelčou ve vlaku do Osaky", place: "Kyoto → Osaka", shape: "landscape", group: "transfer" },
  washer: { id: "washer", src: p("IMG_4568"), alt: "Ovládací panel japonské pračky", caption: "První opravdu jasná vzpomínka na Osaku.", place: "Osaka", shape: "portrait", group: "osaka" },
  dusk: { id: "dusk", src: p("IMG_4572"), alt: "Osaka v podvečer před rozsvícením neonů", place: "Osaka", shape: "portrait", group: "night" },
  city: { id: "city", src: p("IMG_4575"), alt: "Rušná ulice Osaky při stmívání", place: "Osaka", shape: "portrait", group: "night" },
  canal: { id: "canal", src: p("IMG_4581"), alt: "Zářící Dotonbori nad řekou", place: "Dotonbori, Osaka", shape: "portrait", group: "night" },
  familyOsaka: { id: "familyOsaka", src: p("IMG_4583"), alt: "Rodinná fotografie u osvětlené řeky v Osace", caption: "Osaka už byla úplně rozsvícená.", place: "Dotonbori, Osaka", shape: "portrait", group: "night" },
  neon: { id: "neon", src: p("IMG_4590"), alt: "Neony a davy v noční Osace", place: "Dotonbori, Osaka", shape: "portrait", group: "night" },
  street: { id: "street", src: p("IMG_4595"), alt: "Rušná noční ulice v Dotonbori", place: "Dotonbori, Osaka", shape: "portrait", group: "night" },
  wagyuFamily: { id: "wagyuFamily", src: p("IMG_4599"), alt: "Rodina u stolu ve wagyu restauraci", place: "Osaka", shape: "landscape", group: "wagyu" },
  grill: { id: "grill", src: p("IMG_4606"), alt: "Tenké plátky wagyu na grilu uprostřed stolu", place: "Osaka", shape: "landscape", group: "wagyu" },
  wagyu: { id: "wagyu", src: p("IMG_4613"), alt: "Připravené plátky wagyu", place: "Osaka", shape: "landscape", group: "wagyu" },
  closing: { id: "closing", src: p("IMG_4614"), alt: "Klidnější noční ulice v Osace", place: "Osaka", shape: "portrait", group: "night" },
};

const groups = Object.values(photos).reduce<Record<string, Photo[]>>((acc, photo) => { (acc[photo.group] ||= []).push(photo); return acc; }, {});

function StoryPhoto({ photo, role = "story", onOpen, priority = false }: { photo: Photo; role?: "hero" | "story" | "object"; onOpen: (photo: Photo) => void; priority?: boolean }) {
  const width = photo.shape === "landscape" ? 1280 : 960;
  const height = photo.shape === "landscape" ? 960 : 1280;
  return <figure className={`${styles.photo} ${styles[`photo_${role}`]}`}>
    <button type="button" onClick={() => onOpen(photo)} aria-label={`Otevřít fotografii: ${photo.alt}`}>
      <img src={photo.src} alt={photo.alt} width={width} height={height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
      <span aria-hidden="true">↗</span>
    </button>
    {photo.caption && <figcaption>{photo.caption}</figcaption>}
  </figure>;
}

function DetailTeaser({ id, eyebrow, title, copy, cta, onOpen, nested = false }: { id: DetailId; eyebrow: string; title: string; copy: string; cta: string; onOpen: (id: DetailId) => void; nested?: boolean }) {
  return <aside className={`${styles.teaser} ${nested ? styles.teaserNested : ""}`}>
    <span>{eyebrow}</span><h3>{title}</h3><p>{copy}</p><button type="button" onClick={() => onOpen(id)}>{cta} <b>→</b></button>
  </aside>;
}

function DetailPanel({ id, onClose, onPhoto }: { id: DetailId; onClose: () => void; onPhoto: (photo: Photo) => void }) {
  const content = {
    fushimi: { eyebrow: "THE PLACE · KYOTO", title: "Fushimi Inari", lead: "Hora, která začíná slavnými branami a pokračuje lesem, malými svatyněmi, liškami a kamennými ōtsuka.", photos: [photos.tunnel, photos.foxClose, photos.otsuka], body: <><h3>Místo</h3><p>Fushimi Inari Taisha je hlavní svatyně tradice Inari. Celá Inariyama za hlavními budovami je považována za součást posvátného areálu. Podle samotné svatyně vede po horských cestách přibližně deset tisíc torii různých velikostí.</p><p>Brány jsou dary vyjadřující přání nebo vděčnost. Kamenné lišky nejsou Inari samotná; jsou jejími posly. A ōtsuka, které nám tehdy připomínaly malé hroby, jsou votivní kamenné monumenty spojené s osobní vírou v Inari.</p><h3>Our story · 27 July</h3><p>Přišli jsme kvůli „místu s červenými branami“ a prošli celý okruh. Až výš na hoře nám došlo, že se nepohybujeme jen slavnou fotografickou kulisou, ale posvátnou horou plnou menších míst a symbolů.</p></> },
    osaka: { eyebrow: "THE PLACE · KANSAI", title: "Osaka", lead: "Město obchodu, vody, jídla a zábavy — a pro nás prudká změna rytmu po tradičnějším Kyotu.", photos: [photos.familyOsaka, photos.neon, photos.wagyuFamily], body: <><h3>Město</h3><p>Osaka po staletí prosperovala jako obchodní centrum. Její kanály a řeky pomáhaly městu růst a obchodní historie se propsala i do výrazné kultury jídla.</p><p>Pro nás se ten rozdíl neotevřel v encyklopedii, ale během jediného večera: nejdřív obyčejná pračka na apartmánu, potom Dotonbori, světla, davy, řeka a večeře, která přijela vláčkem.</p><h3>Our Osaka</h3><p>Tahle odbočka zachycuje pouze náš první večer. Další dny přinesly Naru, noční toulání, Sakai a nůž, který si odvezl vlastní příběh.</p></> },
    dotonbori: { eyebrow: "OSAKA · MINAMI", title: "Dotonbori", lead: "Řeka, divadla, jídlo a soutěž o pozornost, která se dnes odehrává hlavně v obřích světelných nápisech.", photos: [photos.canal, photos.familyOsaka, photos.street], body: <><h3>Čtvrť u vody</h3><p>Dotonbori vyrostlo kolem kanálu budovaného od počátku 17. století. Později se stalo zábavní a divadelní čtvrtí; restaurace obsluhující návštěvníky představení pomohly vytvořit pověst místa spojeného s jídlem a živou zábavou.</p><h3>Our story · 27 July</h3><p>O projížďce po kanálu jsme chvíli uvažovali, ale fronta nás přesvědčila zůstat na břehu. Řeku a neony jsme si užili odtud — a nic nám nechybělo.</p></> },
  }[id];

  return <div className={styles.detailOverlay} role="dialog" aria-modal="true" aria-label={content.title}>
    <header><button type="button" onClick={onClose}>← Zpět do příběhu</button><span>JAPAN 2026</span></header>
    <article><p className={styles.detailEyebrow}>{content.eyebrow}</p><h2>{content.title}</h2><p className={styles.detailLead}>{content.lead}</p><div className={styles.detailPhotos}>{content.photos.map((photo) => <StoryPhoto key={photo.id} photo={photo} onOpen={onPhoto} />)}</div><div className={styles.detailProse}>{content.body}</div></article>
  </div>;
}

function PhotoViewer({ photo, onClose, onChange }: { photo: Photo; onClose: () => void; onChange: (photo: Photo) => void }) {
  const related = groups[photo.group];
  const index = related.findIndex((item) => item.id === photo.id);
  const [zoom, setZoom] = useState(false);
  const touchX = useRef<number | null>(null);
  const move = (direction: -1 | 1) => onChange(related[(index + direction + related.length) % related.length]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); };
    window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key);
  });
  return <div className={styles.viewer} role="dialog" aria-modal="true" aria-label="Prohlížeč fotografie" onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (touchX.current === null) return; const delta = e.changedTouches[0].clientX - touchX.current; if (Math.abs(delta) > 50) move(delta > 0 ? -1 : 1); touchX.current = null; }}>
    <header><span>{index + 1} / {related.length}</span><div><button type="button" onClick={() => setZoom(!zoom)} aria-label={zoom ? "Zmenšit fotografii" : "Přiblížit fotografii"}>{zoom ? "−" : "+"}</button><button type="button" onClick={onClose} aria-label="Zavřít fotografii">×</button></div></header>
    <button className={styles.viewerPrev} type="button" onClick={() => move(-1)} aria-label="Předchozí fotografie">‹</button>
    <div className={`${styles.viewerImage} ${zoom ? styles.viewerZoom : ""}`}><img src={photo.src} alt={photo.alt} /></div>
    <button className={styles.viewerNext} type="button" onClick={() => move(1)} aria-label="Další fotografie">›</button>
    <footer><strong>{photo.caption || photo.alt}</strong><span>27. července 2026 · {photo.place}</span></footer>
  </div>;
}

export function PrototypeD() {
  const [detail, setDetail] = useState<DetailId | null>(null);
  const [viewer, setViewer] = useState<Photo | null>(null);
  const [map, setMap] = useState<MapKind | null>(null);
  const scrollRef = useRef(0);

  const openLayer = () => { scrollRef.current = window.scrollY; document.body.style.overflow = "hidden"; };
  const closeLayer = () => { document.body.style.overflow = ""; requestAnimationFrame(() => window.scrollTo(0, scrollRef.current)); };
  const openDetail = (id: DetailId) => { openLayer(); setDetail(id); };
  const openViewer = (photo: Photo) => { if (!detail && !map) openLayer(); setViewer(photo); };
  const openMap = (kind: MapKind) => { openLayer(); setMap(kind); };

  useEffect(() => {
    if (location.hash === "#july-27") requestAnimationFrame(() => document.getElementById("july-27")?.scrollIntoView());
    return () => { document.body.style.overflow = ""; };
  }, []);

  return <main className={styles.page}>
    <header className={styles.topbar}><a href="#july-27" aria-label="Přejít na začátek 27. července"><b>JAPAN</b><span>2026</span></a><span>EDITORIAL PROTOTYPE D</span><span>26—28 JUL</span></header>

    <section className={styles.previousDay} aria-labelledby="july-26"><div><span>26 JULY 2026</span><h2 id="july-26">Kyoto</h2><p>Za námi byly opičky, bambusový háj v Arashiyamě a samurajský a kendo workshop. Další ráno jsme balili kufry.</p></div><a href="#july-27">Pokračovat do dalšího dne ↓</a></section>

    <article id="july-27" className={styles.day}>
      <header className={styles.dayHero}><div className={styles.dayTitle}><span>27 JULY 2026</span><h1>Kyoto<br /><i>→ Osaka</i></h1><p>Poslední ráno v Kyotu, celá Inariyama a první večer v neonové Osace.</p></div><StoryPhoto photo={photos.familyFushimi} role="hero" onOpen={openViewer} priority /></header>

      <div className={styles.prose}><p className={styles.opening}>Ráno nás čekala cesta na nádraží. Z ní si toho popravdě moc nepamatuju — nebyla dlouhá, viď, Neli? 😊 Každopádně jsme se úspěšně dostali k Fushimi Inari a poprvé vyzkoušeli japonské lockery.</p><StoryPhoto photo={photos.locker} role="object" onOpen={openViewer} /><p>Vydali jsme se jen s batůžkem směrem k těm krásným branám. Cestou byly stánky se zmrzlinami, kraby a všemožnými dobrotami. Filda neodolal jahodám v cukrové krustě. No… zvláštní. 😂</p></div>
      <div className={styles.pair}><StoryPhoto photo={photos.stall} onOpen={openViewer} /><StoryPhoto photo={photos.strawberry} onOpen={openViewer} /></div>

      <section className={styles.movement}><div className={styles.prose}><h2>Fushimi Inari</h2><p>O Fushimi jsem věděl hlavně to, že je to „to místo s červenými branami“. Představoval jsem si pár desítek metrů, možná pár stovek. Teprve když jsme začali stoupat, došlo nám, jak špatná ta představa byla.</p><p>Torii pokračovaly dál a dál do kopce. Mezi nimi schody, les, malé svatyně a kamenné oltáře. Na začátku bylo lidí hodně, ale s každým dalším úsekem jich ubývalo. Fotek bran máme asi milion.</p></div><div className={styles.sequence}><StoryPhoto photo={photos.gate} onOpen={openViewer} /><StoryPhoto photo={photos.tunnel} onOpen={openViewer} /><StoryPhoto photo={photos.higher} onOpen={openViewer} /><StoryPhoto photo={photos.quiet} onOpen={openViewer} /></div></section>

      <div className={styles.prose}><p>A právě výš na hoře začalo být Fushimi zajímavé jinak než na fotografiích, které člověk zná předem. Všude byly lišky, odbočky k menším svatyním a zvláštní kameny, které nám tehdy připadaly skoro jako malé hroby.</p><p><strong>Co to vlastně je? Co znamenají ty brány? Proč jsou všude lišky? A co jsou ta kamenná místa mezi stromy?</strong> Hmm. Musíme se zeptat kamaráda Chata. 😁</p></div>
      <div className={styles.symbols}><StoryPhoto photo={photos.fox} onOpen={openViewer} /><StoryPhoto photo={photos.otsuka} onOpen={openViewer} /><StoryPhoto photo={photos.altar} onOpen={openViewer} /></div>
      <DetailTeaser id="fushimi" eyebrow="FUSHIMI INARI · THE PLACE + OUR STORY" title="Co jsme to vlastně celé prošli?" copy="Hora Inari, tisíce torii, lišky a zvláštní kamenné ōtsuka." cta="Poznat místo" onOpen={openDetail} />

      <div className={styles.prose}><p>Někde docela vysoko jsme s Nelčou odbočili z hlavní cesty, protože jsme se chtěli podívat na vodopád. Fildovi se nechtělo, takže jsme šli sami.</p><p>Cesta nejdřív klesala do lesa a mezi budovy a potom zase stoupala po schodech. Vodopád jsme nakonec jasně neviděli; jen jsme ho někde tušili. Ale zase jsme vystoupali spoustu schodů navíc… to se v teplíčku hodilo. 😂</p><StoryPhoto photo={photos.stairs} onOpen={openViewer} /><p>Fushimi jsme nakonec prošli celé a docela rychle. Překvapilo mě, jak je celý okruh dlouhý a kolik různých podob má. Brány, schody, les, menší svatyně, oltáře a lišky. A s výškou jako by nerostl jen počet schodů, ale i cena naší oblíbené vody v automatech.</p><StoryPhoto photo={photos.upper} onOpen={openViewer} /></div>
      <EditorialMap kind="fushimi" onExplore={openMap} />

      <div className={styles.prose}><p>Po výstupu jsme byli pořádně zpocení. Restaurace, kterou jsem vybral podle hodnocení na mapách, buď přestala existovat, nebo se před námi dokonale schovala. Skončili jsme tedy jinde, pod klimatizací, kde mohlo být tak deset stupňů. Pocitově. 🤪🥶</p><p>Dali jsme si nějaké univerzální jídlo, nic k zapamatování. Na fotografii zůstal dezert. A cestou zpátky na nádraží jsem neodolal grilované krabí nožce. 😊</p><div className={styles.memoryRow}><StoryPhoto photo={photos.dessert} role="object" onOpen={openViewer} /><StoryPhoto photo={photos.crab} role="object" onOpen={openViewer} /></div></div>

      <section className={styles.transition}><div><span>KYOTO → OSAKA</span><h2>Další kapitola</h2></div><div className={styles.transferPhotos}><StoryPhoto photo={photos.luggage} onOpen={openViewer} /><StoryPhoto photo={photos.train} onOpen={openViewer} /></div></section>
      <EditorialMap kind="transition" onExplore={openMap} />

      <div className={styles.prose}><p>Z příjezdu do Osaky si moc nepamatuju. Nádraží a cestu na apartmán mám jen v útržcích. První opravdu jasná vzpomínka je mnohem obyčejnější.</p><StoryPhoto photo={photos.washer} role="object" onOpen={openViewer} /><p>Na apartmánu byla pračka. Po několika dnech cestování s dětmi výborná zpráva — až na to, že celé ovládání bylo v japonštině. Takže znovu přišel na řadu kamarád Chat: co je který program, kam patří prášek a jak se nastavuje teplota vody?</p><p>Nijak. Tahle pračka neměla normální volbu teploty. 🤷🏻‍♂️</p></div>

      <section className={styles.osakaReveal}><div className={styles.prose}><h2>Osaka po setmění</h2><p>Večer jsme vyrazili ven. A najednou jsme byli v úplně jiném Japonsku.</p><p>Kyoto pro mě bylo pomalejší a tradičnější: čajový obřad, samurajský workshop, chrámy, zahrady a bambus. Osaka byla naleštěná, neonová, rušná a velká. Všude světla, lidé, řeka a lodě.</p></div><div className={styles.nightSequence}><StoryPhoto photo={photos.dusk} onOpen={openViewer} /><StoryPhoto photo={photos.city} onOpen={openViewer} /><StoryPhoto photo={photos.canal} onOpen={openViewer} /><StoryPhoto photo={photos.familyOsaka} onOpen={openViewer} /><StoryPhoto photo={photos.neon} onOpen={openViewer} /><StoryPhoto photo={photos.street} onOpen={openViewer} /></div></section>
      <DetailTeaser id="osaka" eyebrow="OSAKA · THE CITY + OUR OSAKA" title="Proč působila tak jinak než Kyoto?" copy="Město obchodu, vody, jídla a neonů — a začátek dalších tří dnů naší cesty." cta="Poznat město" onOpen={openDetail} />

      <div className={styles.prose}><p>Kolem projížděla malá turistická autíčka připomínající motokáry a zahlédli jsme i auto s podsvíceným podvozkem. Chvíli jsme přemýšleli o projížďce po kanálu, ale byla na ni fronta. Řeku a osvětlené Dotonbori jsme si užili ze břehu.</p></div>
      <DetailTeaser id="dotonbori" eyebrow="OSAKA / MINAMI / DOTONBORI" title="Proč právě tahle část Osaky vypadá takhle?" copy="Řeka, zábava, jídlo a obří nápisy soutěžící o pozornost." cta="Poznat místo" onOpen={openDetail} nested />

      <div className={styles.prose}><p>Večer jsme našli wagyu restauraci. Doprostřed stolu jsme dostali gril a sami si na něm opékali tenké plátky masa.</p><p>A maso nám přivezl… vláček. Jako v Praze.</p></div>
      <div className={styles.wagyuSequence}><StoryPhoto photo={photos.wagyuFamily} onOpen={openViewer} /><StoryPhoto photo={photos.grill} onOpen={openViewer} /><StoryPhoto photo={photos.wagyu} onOpen={openViewer} /></div>
      <footer className={styles.dayEnd}><StoryPhoto photo={photos.closing} onOpen={openViewer} /><p>A pak hurá na kutě. ✨</p></footer>
    </article>

    <section className={styles.nextDay} aria-labelledby="july-28"><div><span>28 JULY 2026</span><h2 id="july-28">Osaka → Nara</h2><p>Ráno jsme z Osaky zamířili do Nary. Čekal nás klidnější příchod kolem Sagi Pond, jeleni, Tōdai-ji, Nigatsu-dō a Kasuga Taisha.</p><small>Začátek další kapitoly · rozsah Prototype D zde končí.</small></div></section>
    <footer className={styles.footer}><span>JAPAN 2026 · TÁTA, FILIP A NELČA</span><a href="#july-27">Zpět k 27. červenci ↑</a></footer>

    {detail && <DetailPanel id={detail} onClose={() => { setDetail(null); closeLayer(); }} onPhoto={setViewer} />}
    {viewer && <PhotoViewer photo={viewer} onChange={setViewer} onClose={() => { setViewer(null); if (!detail && !map) closeLayer(); }} />}
    {map && <ExploreMap kind={map} onClose={() => { setMap(null); closeLayer(); }} />}
  </main>;
}
