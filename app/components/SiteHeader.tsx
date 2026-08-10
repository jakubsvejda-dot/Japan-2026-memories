import Link from "next/link";

export function SiteHeader({ inverse = false }: { inverse?: boolean }) {
  return (
    <header className={`site-header ${inverse ? "site-header--inverse" : ""}`}>
      <Link className="wordmark" href="/" aria-label="Japan 2026 — domů">
        <span>JPN</span>
        <span>2026</span>
      </Link>
      <nav aria-label="Hlavní navigace">
        <Link href="/journey/2026-07-27">Journey</Link>
        <Link href="/places/fushimi-inari">Places</Link>
        <Link href="/moments/shinkansen">Moments</Link>
        <Link href="/#map">Map</Link>
      </nav>
    </header>
  );
}
