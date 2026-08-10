import type { Metadata } from "next";
import Link from "next/link";
import { MemoirMap } from "../../components/MemoirMap";
import { SiteHeader } from "../../components/SiteHeader";

export const metadata: Metadata = {
  title: "Moment — Šinkansen",
  description: "Rychlost, která změnila měřítko naší cesty Japonskem.",
};

export default function ShinkansenMomentPage() {
  return (
    <main className="moment-page">
      <SiteHeader />
      <header className="moment-hero page-shell">
        <p className="eyebrow">Moment napříč cestou · 新幹線</p>
        <h1>Šinkansen</h1>
        <p className="moment-hero__lead">
          Ne jedno místo ani jeden den. Spíš způsob, jak se vzdálenosti mezi
          našimi kapitolami náhle staly součástí příběhu.
        </p>
        <div className="moment-stats" aria-label="Potvrzené přesuny">
          <div><strong>3</strong><span>velké přesuny v příběhu</span></div>
          <div><strong>11</strong><span>dní mezi první a poslední jízdou</span></div>
          <div><strong>東 → 西</strong><span>Tokio na východě, ostrovy na západě</span></div>
        </div>
      </header>

      <section className="rail-map page-shell">
        <MemoirMap variant="rail" dataUrl="/geo/shinkansen.geojson" focus="rail" />
        <p className="map-caption">
          Schematické spojení potvrzených etap; čára nepředstavuje přesné vedení kolejí.
        </p>
      </section>

      <section className="moment-copy page-shell section-pad">
        <div>
          <p className="eyebrow">24. července</p>
          <h2>Tokio → Kjóto</h2>
          <p>
            První velký přesun rozdělil cestu na dvě kapitoly. Tokio přestalo být
            jediným obrazem Japonska a po příjezdu začalo Kjóto — město, které na
            nás podle zdrojového přehledu udělalo silný první dojem.
          </p>
        </div>
        <div>
          <p className="eyebrow">30. července — 3. srpna</p>
          <h2>Dál na západ. A potom zpět.</h2>
          <p>
            Další etapy spojily Ósaku s oblastí Mijadžimy a později Naošimu,
            Himedži a návrat do Tokia. Šinkansen tu není technická poznámka;
            drží pohromadě vzdálené části jedné vzpomínky.
          </p>
        </div>
      </section>

      <figure className="moment-image page-shell">
        <img src="/media/himeji-family.webp" alt="Táta, Filip a Nelča před hradem Himedži během cesty zpět do Tokia" loading="lazy" />
        <figcaption>
          Himedži · 3. srpna. Jedna přesná zastávka mezi ostrovem a návratem do Tokia.
        </figcaption>
      </figure>

      <section className="moment-ending page-shell section-pad">
        <p className="japanese-display" aria-hidden="true">東京　京都　大阪　姫路</p>
        <h2>Vlak jako spojovací tkáň cesty.</h2>
        <p>
          Tenhle Moment zůstává záměrně střídmý: potvrzené etapy, mapa a místa,
          která díky nim následovala. Osobní drobnosti z jednotlivých jízd čekají
          na doplnění z fotografií a vzpomínek.
        </p>
        <Link className="text-link" href="/">← Zpět na začátek cesty</Link>
      </section>
    </main>
  );
}
