import type { Metadata } from "next";
import Link from "next/link";
import { DayMapStory } from "../../components/DayMapStory";
import { SiteHeader } from "../../components/SiteHeader";
import { day27, fushimiFacts } from "../../data/memories";

export const metadata: Metadata = {
  title: "27. července — Fušimi Inari → Ósaka",
  description: "Jeden den mezi tichem bran a neonovou nocí v Dótonbori.",
};

export default function Day27Page() {
  return (
    <main className="day-page">
      <section className="day-hero">
        <SiteHeader inverse />
        <img
          src="/media/fushimi-gates.webp"
          alt="Průhled dlouhou řadou oranžových tori ve Fušimi Inari"
          fetchPriority="high"
        />
        <div className="day-hero__shade" />
        <div className="day-hero__content page-shell">
          <p className="eyebrow light">{day27.chapter} · {day27.date}</p>
          <h1>{day27.title}</h1>
          <p>{day27.intro}</p>
          <div className="route-line" aria-label={day27.subtitle}>
            {day27.subtitle.split(" → ").map((place, index) => (
              <span key={place}>
                {place}
                {index < 3 && <i aria-hidden="true" />}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="day-opening page-shell section-pad">
        <div className="day-opening__date">
          <strong>27</strong>
          <span>ČERVENEC<br />PONDĚLÍ</span>
        </div>
        <div className="day-opening__copy">
          <p className="dropcap">
            Tenhle den má v datech jasnou osu a na fotografiích ještě jasnější
            proměnu. Začíná v Kjótu, stoupá pod tisíci tori a končí u vody,
            světelných nápisů a večerního ruchu Dótonbori.
          </p>
          <div className="evidence-row">
            {day27.evidence.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </section>

      <section className="photo-duet page-shell">
        <figure className="photo-tall">
          <img src="/media/fushimi-nelca.webp" alt="Nelča prochází mezi tori ve Fušimi Inari" />
          <figcaption>Stoupání mezi branami · Fušimi Inari</figcaption>
        </figure>
        <figure className="photo-wide">
          <img src="/media/fushimi-shrine.webp" alt="Hlavní budova svatyně Fušimi Inari pod letní oblohou" />
          <figcaption>Ještě před tunelem tori začíná svatyně otevřeným nádvořím.</figcaption>
        </figure>
      </section>

      <section className="place-interlude section-pad">
        <div className="page-shell place-interlude__grid">
          <div className="place-interlude__title">
            <p className="eyebrow">Place story · 伏見稲荷大社</p>
            <h2>Co jsme vlastně procházeli?</h2>
            <p>
              Fušimi Inari není kulisa z oranžových bran. Je to svatyně, hora
              a živá tradice darů, proseb a poděkování.
            </p>
            <Link className="text-link" href="/places/fushimi-inari">
              Otevřít celý příběh místa ↗
            </Link>
          </div>
          <div className="place-facts">
            {fushimiFacts.map((fact, index) => (
              <article key={fact.label}>
                <span>0{index + 1}</span>
                <h3>{fact.label}</h3>
                <p>{fact.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <figure className="full-bleed-photo">
        <img src="/media/fushimi-detail.webp" alt="Tori ve Fušimi Inari pohledem vzhůru" loading="lazy" />
        <figcaption>Brána za branou. Každá nese stopu něčího daru.</figcaption>
      </figure>

      <section className="transition-title page-shell section-pad">
        <p className="eyebrow">Jedna stopa · dvě města</p>
        <h2>Kjóto se vzdálilo.<br />Ósaka ještě nebyla vidět.</h2>
      </section>

      <DayMapStory />

      <section className="osaka-section section-pad">
        <div className="page-shell osaka-heading">
          <p className="eyebrow light">19:36 · 道頓堀</p>
          <h2>Dótonbori</h2>
          <p>
            V Polarsteps je mezi těmito dvěma místy jen sedm a půl hodiny.
            Ve fotografiích vypadají jako dvě různá Japonska.
          </p>
        </div>
        <div className="osaka-collage page-shell">
          <figure className="osaka-collage__entry">
            <img src="/media/dotonbori-entry.webp" alt="Vstup do večerní ulice Dótonbori" loading="lazy" />
          </figure>
          <figure className="osaka-collage__canal">
            <img src="/media/dotonbori-canal.webp" alt="Kanál Dótonbori s odrazy světel" loading="lazy" />
          </figure>
          <figure className="osaka-collage__street">
            <img src="/media/dotonbori-street.webp" alt="Rušná křižovatka v noční Ósace" loading="lazy" />
          </figure>
          <figure className="osaka-collage__family">
            <img src="/media/dotonbori-family.webp" alt="Rodinná fotografie u kanálu Dótonbori" loading="lazy" />
          </figure>
          <figure className="osaka-collage__food">
            <img src="/media/dotonbori-food.webp" alt="Výběr masa připraveného k večeři" loading="lazy" />
          </figure>
        </div>
        <div className="page-shell day-closing">
          <p className="eyebrow light">Konec dne</p>
          <p>
            Pilot tady končí přesně tam, kde se klidná vertikála bran změnila
            v horizont světel podél vody. Další den už patřil Naře a jiné
            kapitole cesty.
          </p>
          <Link className="text-link light-link" href="/moments/shinkansen">
            Pokračovat momentem Šinkansen →
          </Link>
        </div>
      </section>
    </main>
  );
}
