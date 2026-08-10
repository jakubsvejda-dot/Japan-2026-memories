import type { Metadata } from "next";
import Link from "next/link";
import { MemoirMap } from "./components/MemoirMap";
import { SiteHeader } from "./components/SiteHeader";
import { chapters, trip } from "./data/memories";

export const metadata: Metadata = {
  title: "Japan 2026 — naše cesta",
  description: "Táta, Filip a Nelča. Sedmnáct dní napříč Japonskem.",
};

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <SiteHeader inverse />
        <img
          className="home-hero__image"
          src="/media/fushimi-family.webp"
          alt="Táta, Filip a Nelča mezi oranžovými branami ve Fušimi Inari"
          fetchPriority="high"
        />
        <div className="home-hero__veil" />
        <div className="home-hero__content page-shell">
          <p className="eyebrow light">{trip.japaneseTitle}</p>
          <h1>{trip.title}</h1>
          <div className="home-hero__meta">
            <span>{trip.dates}</span>
            <span>{trip.people}</span>
          </div>
          <p className="home-hero__intro">{trip.intro}</p>
          <Link className="text-link light-link" href="/journey/2026-07-27">
            Začít jedním dnem <span aria-hidden="true">↘</span>
          </Link>
        </div>
        <div className="scroll-cue" aria-hidden="true">SCROLL</div>
      </section>

      <section className="opening-note page-shell section-pad">
        <div>
          <p className="eyebrow">Naše cesta</p>
          <h2>Ne itinerář. To, co zůstalo.</h2>
        </div>
        <p className="lead-copy">
          Tahle vzpomínka začíná mapou, ale pokračuje drobnými detaily:
          světlem mezi branami, horkem, čekáním, jídlem a místy, která se
          během jediného dne dokázala úplně proměnit.
        </p>
      </section>

      <section className="journey-map-section section-pad" id="map">
        <div className="page-shell section-heading">
          <p className="eyebrow">20 / 07 — 05 / 08</p>
          <h2>Od Tokia k ostrovům a zpět</h2>
          <p>27 451 km v exportu celé cesty · 31 zaznamenaných zastavení</p>
        </div>
        <div className="page-shell map-frame map-frame--journey">
          <MemoirMap variant="journey" dataUrl="/geo/journey.geojson" />
          <p className="map-caption">
            Praha — Dubaj — Tokio — Fudži — Kjóto — Ósaka — Mijadžima —
            Naošima — Himedži — Tokio
          </p>
        </div>
      </section>

      <section className="chapters section-pad">
        <div className="page-shell section-heading section-heading--split">
          <div>
            <p className="eyebrow">Kapitoly</p>
            <h2>Cesta, která měnila tempo</h2>
          </div>
          <p>V pilotu je otevřen jeden den na hraně Kjóta a Ósaky.</p>
        </div>
        <div className="chapter-rail">
          {chapters.map((chapter) => {
            const card = (
              <>
                <img src={chapter.image} alt="" loading="lazy" />
                <div className="chapter-card__scrim" />
                <div className="chapter-card__content">
                  <span className="chapter-card__number">{chapter.number}</span>
                  <h3>{chapter.title}</h3>
                  <span>{chapter.dates}</span>
                  {chapter.status === "available" && (
                    <span className="chapter-card__open">Otevřít pilot ↗</span>
                  )}
                </div>
              </>
            );
            return chapter.status === "available" ? (
              <Link
                className="chapter-card"
                href="/journey/2026-07-27"
                key={chapter.number}
              >
                {card}
              </Link>
            ) : (
              <article className="chapter-card chapter-card--future" key={chapter.number}>
                {card}
              </article>
            );
          })}
        </div>
      </section>

      <section className="feature-links page-shell section-pad">
        <Link className="feature-link feature-link--day" href="/journey/2026-07-27">
          <p className="eyebrow light">Journey · 27 / 07</p>
          <h2>Z tisíce bran do neonové noci</h2>
          <span>Číst příběh dne →</span>
        </Link>
        <Link className="feature-link feature-link--moment" href="/moments/shinkansen">
          <p className="eyebrow">Moment napříč cestou</p>
          <h2>Šinkansen</h2>
          <span>Otevřít moment →</span>
        </Link>
      </section>

      <footer className="site-footer page-shell">
        <p>Japan 2026 · Táta, Filip a Nelča</p>
        <p>První designový prototyp · fotografie z Polarsteps</p>
      </footer>
    </main>
  );
}
