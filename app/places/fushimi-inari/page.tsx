import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../../components/SiteHeader";
import { fushimiFacts, sources } from "../../data/memories";

export const metadata: Metadata = {
  title: "Fušimi Inari Taiša",
  description: "Svatyně, hora a tisíce bran — Place story z naší cesty.",
};

export default function FushimiPlacePage() {
  return (
    <main className="place-page">
      <SiteHeader />
      <header className="place-hero page-shell">
        <div className="place-hero__copy">
          <p className="eyebrow">Place 01 · Kjóto</p>
          <p className="japanese-display">伏見稲荷大社</p>
          <h1>Fušimi Inari Taiša</h1>
          <p className="lead-copy">
            Místo, kde slavný obraz tisíce oranžových bran dává smysl teprve
            ve chvíli, kdy zjistíme, že cesta pokračuje vzhůru po celé hoře.
          </p>
          <Link className="text-link" href="/journey/2026-07-27">
            ← Zpět do dne 27. července
          </Link>
        </div>
        <img src="/media/fushimi-up.webp" alt="Pohled vzhůru mezi vysokými tori ve Fušimi Inari" />
      </header>

      <section className="place-essay page-shell section-pad">
        <div className="place-essay__intro">
          <p className="dropcap">
            Inari patří k nejznámějším japonským božstvům. Kořeny jeho významu
            sahají k rýži a obživě; časem se přidala prosperita a úspěch. Svatyně
            ve Fušimi je hlavním místem této tradice a hora Inari její posvátnou krajinou.
          </p>
        </div>
        <div className="place-essay__facts">
          {fushimiFacts.map((fact) => (
            <article key={fact.label}>
              <h2>{fact.label}</h2>
              <p>{fact.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="place-photo-band">
        <img src="/media/fushimi-family.webp" alt="Táta, Filip a Nelča mezi tori" loading="lazy" />
        <img src="/media/fushimi-gates.webp" alt="Prázdnější úsek cesty lemované tori" loading="lazy" />
        <img src="/media/fushimi-nelca.webp" alt="Detail chůze mezi popsanými branami" loading="lazy" />
      </section>

      <section className="place-reflection page-shell section-pad">
        <p className="eyebrow">Naše návštěva · potvrzeno exportem</p>
        <h2>Čím dál od začátku, tím víc se obraz měnil.</h2>
        <p>
          Fotografie zachycují hlavní svatyni, husté úseky tori i chvíle, kdy se
          proud lidí rozestoupil. GPS stopa potvrzuje pohyb po areálu mezi
          příchodem před polednem a odjezdem směrem k Ósace.
        </p>
      </section>

      <aside className="source-note page-shell">
        <p className="eyebrow">Faktické zdroje</p>
        <ul>
          {sources.map((source) => (
            <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></li>
          ))}
        </ul>
      </aside>
    </main>
  );
}
