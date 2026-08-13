"use client";

import { useState } from "react";
import styles from "./editorial.module.css";

type Variant = "A" | "B" | "C";
const P = "/editorial-july27/";

const photos = {
  locker: `${P}IMG_4493.jpg`, strawberry: `${P}IMG_4495.jpg`, approach: `${P}IMG_4497.jpg`,
  tunnel: `${P}IMG_4501.jpg`, familyTorii: `${P}IMG_4503.jpg`, ascent: `${P}IMG_4523.jpg`,
  quiet: `${P}IMG_4530.jpg`, altar: `${P}IMG_4541.jpg`, upper: `${P}IMG_4555.jpg`,
  dessert: `${P}IMG_4561.jpg`, crab: `${P}IMG_4562.jpg`, luggage: `${P}IMG_4563.jpg`,
  train: `${P}IMG_4564.jpg`, washer: `${P}IMG_4568.jpg`, dusk: `${P}IMG_4572.jpg`,
  canal: `${P}IMG_4581.jpg`, familyOsaka: `${P}IMG_4583.jpg`, neon: `${P}IMG_4590.jpg`,
  street: `${P}IMG_4595.jpg`, wagyuFamily: `${P}IMG_4599.jpg`, grill: `${P}IMG_4606.jpg`,
  wagyu: `${P}IMG_4613.jpg`, fox: `${P}supplement_fox_closeup.jpg`, foxContext: `${P}supplement_fox_context.jpg`,
  otsuka: `${P}supplement_otsuka_stones.jpg`, stoneTorii: `${P}supplement_upper_mountain_stone_torii.jpg`,
  stairs: `${P}supplement_waterfall_detour_nelca_stairs.jpg`,
};

function Photo({ src, alt, caption, wide = false }: { src: string; alt: string; caption?: string; wide?: boolean }) {
  return <figure className={wide ? styles.widePhoto : styles.photo}><img src={`${src}?v=2`} alt={alt} loading="lazy" />{caption && <figcaption>{caption}</figcaption>}</figure>;
}

function Switcher({ active, onChange, bottom = false }: { active: Variant; onChange: (v: Variant) => void; bottom?: boolean }) {
  const options: [Variant, string][] = [["A", "Storyboard"], ["B", "Photo essay"], ["C", "Travelogue"]];
  return <nav className={`${styles.switcher} ${bottom ? styles.bottomSwitcher : ""}`} aria-label="Zvolit způsob vyprávění">
    {bottom && <span className={styles.compare}>Porovnat jinou verzi</span>}
    <div>{options.map(([key, label]) => <button key={key} type="button" aria-pressed={active === key} onClick={() => onChange(key)}><b>{key}</b><span>{label}</span></button>)}</div>
  </nav>;
}

function Hero({ mode }: { mode: Variant }) {
  return <header className={`${styles.hero} ${styles[`hero${mode}`]}`}>
    <div className={styles.eyebrow}>27. července 2026 · den 8</div>
    <h1>{mode === "B" ? <>Kyoto<br />→ Osaka</> : <>Z Kyota<br />do <em>Osaky</em></>}</h1>
    <p>Kyoto → Fushimi Inari → Osaka</p>
    {mode === "B" && <Photo src={photos.train} alt="Táta s Nelčou ve vlaku z Kyota do Osaky" wide />}
  </header>;
}

function MapSlot() {
  return <section className={styles.mapSlot} aria-label="Místo pro budoucí mapu"><span>KYOTO</span><i>→</i><span>OSAKA</span><p>Mapa přesunu bude doplněna v samostatném mapovém prototypu.</p></section>;
}

function Storyboard() {
  return <article className={`${styles.story} ${styles.storyA}`}>
    <Hero mode="A" />
    <section className={styles.lead}><p>Kyoto za námi nechávalo bambusový háj a opičky v Arashiyamě, čajový obřad, samurajský workshop, večerní procházky, krásné ubytování i naše první zážitky s wagyu.</p><p>Bylo nám tam krásně. Ale nebylo nám líto, že odjíždíme.</p><p>Ne proto, že by se nám tam nelíbilo — ale protože před námi byla vždycky <strong>další kapitola</strong>.</p><p>Nejdřív ještě jedno velmi tradiční Kyoto. A večer… Osaka. ✨</p></section>

    <section><h2>Kufry do skříňky.<br />A vzhůru.</h2><Photo src={photos.locker} alt="Tři cestovní zavazadla uložená v japonské nádražní skříňce" /><p>Ráno nás čekal pěší výlet na nádraží. Z cesty si toho popravdě moc nepamatuju. Nebyla dlouhá, viď, Neli? 😊</p><p>U Fushimi Inari jsme poprvé vyzkoušeli japonské lockery.</p><p className={styles.punch}>Tři zavazadla. Jedna skříňka.<br /><strong>Všechno se vešlo. 💪</strong></p><div className={styles.duo}><Photo src={photos.strawberry} alt="Filda se sladkostí u stánků cestou ke svatyni" /><p>Cesta ke svatyni byla lemovaná stánky se zmrzlinami, dobrotami, kraby… Filda samozřejmě neodolal.<br /><br /><strong>Jahody v cukrové krustě 🍓</strong><br /><br />No… <strong>zvláštní. 😂</strong></p></div></section>

    <section><h2>Brány, které nekončí</h2><Photo src={photos.familyTorii} alt="Rodinná selfie mezi oranžovými torii ve Fushimi Inari" wide /><p>Představoval jsem si pár desítek metrů. Možná pár stovek. Rozhodně jsem nečekal <strong>tohle</strong>.</p><p>Brána za branou. Schody. Další brány. Další schody.</p><Photo src={photos.ascent} alt="Cesta vzhůru pod řadou torii" /><p>Na začátku spousta lidí. Čím výš jsme šli, tím jich ubývalo. Město pomalu mizelo a kolem nás zůstával les, torii, malé svatyně, kamenné oltáře a lišky.</p><p className={styles.punch}>Co znamenají brány? Proč jsou všude lišky? A co jsou ty zvláštní kameny?<br /><strong>Musíme se zeptat kamaráda Chata. 😁</strong></p></section>

    <aside className={styles.placeStory}><span>PLACE STORY · FUSHIMI INARI TAISHA</span><h2>Co jsme to vlastně celé prošli?</h2><p>Fushimi Inari není jen slavná cesta pod červenými branami. Je to hlavní svatyně zasvěcená <strong>Inari</strong>, božstvu spojovanému s rýží, úrodou a prosperitou a později také s obchodním úspěchem.</p><p>Za hlavní svatyní se zvedá <strong>Inariyama</strong> — hora protkaná cestami, menšími svatyněmi, oltáři a posvátnými místy.</p><Photo src={photos.tunnel} alt="Nelča prochází hustým tunelem oranžových torii" wide /><h3>Tisíce torii</h3><p>Torii označují vstup do posvátného prostoru. Na Inariyamě jich stojí tisíce; svatyně uvádí přibližně deset tisíc různých velikostí. Mnohé věnovali jednotlivci nebo firmy. Nápisy často nesou jméno dárce a datum darování.</p><div className={styles.duo}><Photo src={photos.fox} alt="Kamenná liška, posel Inari" /><div><h3>A ty lišky? 🦊</h3><p>Liška není samotná Inari. Je jejím <strong>poslem</strong>.</p></div></div><Photo src={photos.otsuka} alt="Kamenné votivní monumenty ōtsuka mezi stromy" /><h3>A „hroby“?</h3><p>Nejsou to hroby. Jsou to <strong>ōtsuka</strong> — kamenné votivní monumenty spojené s osobní vírou v Inari.</p><p className={styles.punch}>Najednou už člověk neprochází „atrakcí s červenými branami“.<br /><strong>Prochází posvátnou horou.</strong></p></aside>

    <section><h2>Vodopád, který jsme neviděli</h2><Photo src={photos.stairs} alt="Nelča stoupá po lesních schodech na odbočce k vodopádu" wide /><p>Někde docela vysoko jsme s Nelčou objevili možnost odbočit k vodopádu. Filda se rozhodl, že <strong>vodopád zase tolik vidět nepotřebuje. 😁</strong></p><p>Cesta vedla nejdřív dolů, někam mezi budovy a les. Pak zase nahoru. A samozřejmě po schodech. Spoustě schodů.</p><p>Vodopád jsme nakonec vůbec neviděli. Místo toho jsme si přidali další porci převýšení a napojili se zpátky na hlavní trasu.</p><p className={styles.score}><span>Vodopád</span><b>0</b><span>Schody navíc</span><b>mnoho</b></p></section>

    <section><h2>Dali jsme to celé</h2><Photo src={photos.stoneTorii} alt="Tiché horní partie posvátné hory s kamenným torii" /><p>Fushimi jsme nakonec prošli celé. Překvapilo nás, jak je okruh dlouhý. Kolik je tam schodů, lesa, malých svatyní, oltářů a cest.</p><p>A samozřejmě bran. <strong>Strašně moc bran.</strong></p><p>Dokonce i cena naší oblíbené vody v automatu stoupala společně s námi. 😁</p></section>

    <section><h2>Oběd v mrazáku 🥶</h2><div className={styles.duo}><Photo src={photos.dessert} alt="Dezert z oběda po výstupu" /><p>Restauraci vybranou podle hodnocení jsme nenašli. Skončili jsme tedy jinde — zpocení po výstupu, pod klimatizací, která nám připadala jako deset stupňů.<br /><br />Jídlo si nepamatuju. <strong>Dezert máme vyfocený.</strong></p></div><Photo src={photos.crab} alt="Stánek s grilovanými krabími nohami" caption="A cestou zpátky na nádraží ještě grilovaná krabí nožka. 😊" /></section>
    <MapSlot />
    <section className={styles.osaka}><h2>Welcome to Osaka</h2><Photo src={photos.washer} alt="Ovládací panel japonské pračky na apartmánu v Osace" /><p>První jasná vzpomínka na Osaku není nádraží ani cesta na apartmán.</p><p className={styles.punch}><strong>Máme pračku! 💪</strong><br />Jenomže… je celá japonsky.</p><p>Co je který program? Kam se dává prášek? Jak nastavíme teplotu?</p><p><strong>Nijak. 🤷🏻‍♂️</strong> Pračka žádné nastavení teploty nemá.</p><Photo src={photos.canal} alt="Osvětlený kanál v Dotonbori plný lodí a neonů" wide /><h2>A pak se rozsvítila Osaka</h2><p>Kyoto bylo klidnější. Tradiční. <strong>Osaka zářila.</strong> Neony. Světla. Spousta lidí. Řeka. Lodě. Motokáry. A dokonce auto s podsvíceným podvozkem.</p><Photo src={photos.familyOsaka} alt="Rodinná fotografie u osvětlené řeky v Osace" /><h3>Cruise, který nebyl</h3><p>Chvíli jsme řešili projížďku po kanálu. Pak jsme uviděli frontu. <strong>Tak nic. 😁</strong> Dotonbori jsme si užili ze břehu.</p><div className={styles.duo}><Photo src={photos.wagyuFamily} alt="Rodina u stolu ve wagyu restauraci" /><Photo src={photos.wagyu} alt="Tenké plátky wagyu připravené ke grilování" /></div><h2>Wagyu přijíždí vlakem 🚂🥩</h2><p>Maso jsme si opékali na grilu uprostřed stolu. A přivezl nám ho vláček. Jako v Praze. 😂</p><p className={styles.finalLine}>Kyoto bylo pryč.<br /><strong>Osaka právě začala.</strong><br /><small>A pak hurá na kutě. ✨</small></p></section>
  </article>;
}

function PhotoEssay() {
  return <article className={`${styles.story} ${styles.storyB}`}><Hero mode="B" />
    <section><h2>Ještě jedno Kyoto</h2><p>Bylo nám v Kyotu krásně — opičky a bambus, čajový obřad, samurajský workshop, večery, wagyu.</p><p>Ale nebylo nám líto odjíždět. <strong>Před námi byla další kapitola.</strong></p></section>
    <div className={styles.photoStrip}><Photo src={photos.locker} alt="Tři zavazadla v nádražní skříňce" /><Photo src={photos.strawberry} alt="Filda s jahodami v cukrové krustě" /></div><section className={styles.fragments}><p><b>Tři kufry.</b><br />Jedna skříňka.</p><p>Pak už jen batůžek a vzhůru.</p><p><b>Jahody v cukrové krustě.</b><br />No… zvláštní. 😂</p></section>
    <Photo src={photos.tunnel} alt="Nelča v tunelu oranžových torii" wide /><section><h2>Brány, které nekončí</h2><p>Myslel jsem, že nás čeká pár desítek metrů červených torii.</p><p className={styles.bigText}>Čekala nás <strong>celá hora.</strong></p></section>
    <div className={styles.cascade}><Photo src={photos.familyTorii} alt="Rodinná selfie mezi torii" /><Photo src={photos.ascent} alt="Stoupání pod torii" /><Photo src={photos.quiet} alt="Nelča ve vyšší a klidnější části trasy" /></div><section className={styles.fragments}><p>Brána.<br />Schody.<br />Další brána.</p><p>Čím výš jsme šli, tím méně lidí kolem nás bylo.</p><p><b>Co jsou všechny ty brány?<br />Proč lišky?<br />A proč to místy vypadá skoro jako hřbitov?</b></p></section>
    <section className={styles.factsB}><h3>Co jsme vlastně procházeli?</h3><p>Fushimi Inari je hlavní svatyně zasvěcená Inari a hora za ní je sama posvátným prostorem.</p><div className={styles.factPhotos}><Photo src={photos.foxContext} alt="Kamenná liška v prostoru svatyně" caption="Lišky jsou poslové Inari." /><Photo src={photos.otsuka} alt="Kamenné votivní monumenty ōtsuka" caption="Ōtsuka nejsou hroby." /></div><p>Po cestách stojí <strong>tisíce torii</strong> věnovaných jednotlivci a firmami. Najednou už to nebylo jen slavné místo na fotku.</p></section>
    <Photo src={photos.stairs} alt="Nelča na lesních schodech při odbočce k vodopádu" wide /><section className={styles.centerBeat}><h2>Vodopád: 0</h2><p>Schody navíc: mnoho. 😂</p><small>Vodopád jsme někde tušili. Neviděli jsme ho.</small></section>
    <Photo src={photos.stoneTorii} alt="Tichá horní část hory s kamenným torii" wide /><section className={styles.centerBeat}><h2>Dali jsme to celé.</h2><p>Celou Inariyamu.</p><small>A s nadmořskou výškou rostla cena vody. 😁</small></section>
    <div className={styles.photoStrip}><Photo src={photos.dessert} alt="Vyfocený dezert z oběda" caption="Jídlo si nepamatuju. Dezert máme vyfocený." /><Photo src={photos.crab} alt="Grilované krabí nohy u stánku" caption="Ještě grilovaná krabí nožka. 😊" /></div><MapSlot />
    <section className={styles.washerBeat}><Photo src={photos.washer} alt="Japonský ovládací panel pračky" /><div><span>První jasná vzpomínka na Osaku?</span><h2>Pračka. 😂</h2><p>Celá japonsky. Teplota vody? <strong>Nenastavuje se.</strong></p></div></section>
    <Photo src={photos.dusk} alt="První soumrak nad rušnými ulicemi Osaky" wide /><section className={styles.neonWords}><h2>A pak se rozsvítila Osaka.</h2><p>Neony.<br />Řeka.<br />Lodě.<br />Davy lidí.<br />Motokáry.</p></section><Photo src={photos.canal} alt="Řeka a neony v nočním Dotonbori" wide /><div className={styles.osakaGrid}><Photo src={photos.familyOsaka} alt="Rodina u osvětlené řeky" /><Photo src={photos.neon} alt="Neonová noční ulice v Osace" /><Photo src={photos.street} alt="Davy v nočních ulicích Osaky" /></div><section className={styles.centerBeat}><p>Cruise?</p><h2>Fronta.<br />Tak nic. 😁</h2></section><Photo src={photos.wagyuFamily} alt="Rodina u grilu ve wagyu restauraci" wide /><section className={styles.centerBeat}><h2>Wagyu. Gril.<br />Vláček. 🚂🥩</h2><p>A pak hurá na kutě. ✨</p></section>
  </article>;
}

function Travelogue() {
  return <article className={`${styles.story} ${styles.storyC}`}><Hero mode="C" /><div className={styles.prose}>
    <p className={styles.dropcap}>Kyoto za námi nechávalo několik hodně rozdílných vzpomínek: opičky a bambusový háj, čajový obřad, samurajský workshop, večerní atmosféru města, krásné ubytování i první wagyu. Bylo nám tam krásně, ale nebylo nám líto, že odjíždíme. Vlastně jsme to tak měli skoro všude. Odjezd neznamenal konec něčeho, co bychom nechtěli opustit; znamenal, že se před námi otevírá další část cesty.</p>
    <p>Ještě před Osakou nás čekalo Fushimi Inari. Ráno jsme došli na nádraží a poprvé vyzkoušeli japonské lockery. Všechna tři zavazadla se s trochou dobré vůle vešla dovnitř, takže jsme mohli vyrazit jen s batohem. Cestou ke svatyni byly stánky se zmrzlinami, kraby a všemožnými dobrotami. Filda si koupil jahody v cukrové krustě. Vypadaly lákavě. Chuť byla… zvláštní.</p><div className={styles.prosePair}><Photo src={photos.locker} alt="Tři cestovní zavazadla v nádražní skříňce" /><Photo src={photos.strawberry} alt="Filda s jahodami v cukrové krustě" /></div>
    <p>O Fushimi Inari jsem věděl hlavně to, že je to slavné místo s červenými branami. Představoval jsem si pár desítek, možná stovek metrů. Teprve když jsme začali stoupat, došlo nám, jak špatná ta představa byla. Torii pokračovaly dál a dál do kopce. Mezi nimi schody, les, malé svatyně a kamenné oltáře. Na začátku bylo lidí hodně, ale s každým dalším úsekem jich ubývalo.</p><Photo src={photos.familyTorii} alt="Rodinná selfie mezi torii ve Fushimi Inari" wide />
    <p>A právě výš na hoře začalo být Fushimi Inari zajímavé jiným způsobem než na fotografiích, které člověk zná předem. Všude byly lišky, zvláštní kameny a odbočky k menším svatyním. Některá místa nám připadala skoro jako hřbitov a vlastně jsme netušili, na co se díváme.</p>
    <p>Fushimi Inari je hlavní svatyně zasvěcená Inari a posvátný prostor pokračuje na horu Inari za ní. Torii označují vstup do posvátného prostoru a na horských cestách jich stojí tisíce, mnohé darované jednotlivci nebo firmami. Lišky, které jsme potkávali v kamenné podobě, nejsou samotná Inari; jsou jejími posly. A kameny, které nám připomínaly náhrobky, jsou ōtsuka — votivní monumenty spojené s osobní vírou v Inari. Když člověk tohle ví, začne les kolem torii působit úplně jinak. Už to není jen dlouhá cesta slavnými červenými branami, ale posvátná hora plná menších míst, významů a symbolů.</p><div className={styles.prosePair}><Photo src={photos.fox} alt="Kamenná liška, posel Inari" /><Photo src={photos.otsuka} alt="Votivní kameny ōtsuka mezi stromy" /></div>
    <p>Někde docela vysoko jsme s Nelčou odbočili z hlavní cesty, protože jsme chtěli najít vodopád. Fildovi se nechtělo, takže jsme šli sami. Cesta nejdřív klesala do lesa a mezi budovy a potom samozřejmě zase stoupala po schodech. V tom vedru to byla výborná volba. Vodopád jsme nakonec neviděli; jen jsme ho někde tušili. Zato jsme si přidali spoustu schodů a o kus výš se znovu napojili na hlavní cestu směrem k vrcholu.</p><Photo src={photos.stairs} alt="Nelča stoupá po schodech v lese při hledání vodopádu" wide />
    <p>Fushimi jsme nakonec prošli celé a docela rychle. Nejvíc mě překvapilo, jak je hora dlouhá a kolik různých podob má. A pobavilo nás, že s výškou nerostl jen počet schodů, ale i cena naší oblíbené vody v automatech.</p><p>Po výstupu jsme byli pořádně zpocení. Restaurace, kterou jsem vybral podle hodnocení na mapách, buď přestala existovat, nebo se před námi dokonale schovala, a tak jsme skončili jinde. Klimatizace uvnitř nám po horku venku připadala skoro arktická. Jídlo nebylo ničím, co bych si dnes pamatoval; zato mám fotku dezertu. Cestou na nádraží jsem si ještě dal grilovanou krabí nožku.</p><Photo src={photos.dessert} alt="Dezert po výstupu na Inariyamu" />
    <MapSlot />
    <p>Z příjezdu do Osaky mám jen útržky. Nádraží ani cestu na apartmán si pořádně nevybavuju. První opravdu jasná vzpomínka je mnohem obyčejnější: na apartmánu byla pračka. Po několika dnech cestování skvělá zpráva — až na to, že celé ovládání bylo v japonštině. Takže znovu přišel na řadu kamarád Chat a otázky, co je který program, kam patří prášek a jak se nastavuje teplota vody. Nijak. Tahle pračka ji nastavovat neuměla.</p><Photo src={photos.washer} alt="Japonský ovládací panel pračky na apartmánu" />
    <p>Teprve večer pro mě Osaka skutečně začala. Vyšli jsme do Dotonbori a ocitli se v úplně jiném Japonsku. Kyoto pro mě bylo pomalejší a tradičnější: čajový obřad, samurajský workshop, chrámy, zahrady a bambus. Osaka byla naleštěná, neonová, rušná a velká. Všude světla, lidé, řeka a lodě. Kolem projížděla malá turistická autíčka připomínající motokáry a zahlédli jsme i auto s podsvíceným podvozkem.</p><Photo src={photos.canal} alt="Noční Dotonbori, řeka a zářící město" wide />
    <p>Chvíli jsme přemýšleli o projížďce po kanálu, ale byla na ni fronta, takže jsme ji bez velkého přemlouvání vynechali. Řeku a neony jsme si užili ze břehu.</p><Photo src={photos.familyOsaka} alt="Rodinná fotografie u noční řeky v Osace" />
    <p>Večer jsme našli wagyu restauraci, kde jsme si na grilu uprostřed stolu opékali tenké plátky masa. A jídlo nám přivezl vláček — trochu jako doma v Praze. Po celé Inariyamě, přesunu do nového města a prvním večeru v neonové Osace jsme už byli unavení.</p><p className={styles.coda}>A pak hurá na kutě.</p><Photo src={photos.grill} alt="Wagyu opékané na grilu uprostřed stolu" wide />
  </div></article>;
}

export function EditorialExperiment() {
  const [variant, setVariant] = useState<Variant>("A");
  const change = (next: Variant) => { setVariant(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <main className={styles.page}><Switcher active={variant} onChange={change} />{variant === "A" ? <Storyboard /> : variant === "B" ? <PhotoEssay /> : <Travelogue />}<Switcher active={variant} onChange={change} bottom /><footer><span>JAPAN 2026</span><span>Kyoto → Osaka</span></footer></main>;
}
