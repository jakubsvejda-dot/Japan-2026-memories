"use client";

import { useEffect, useState } from "react";
import { MemoirMap } from "./MemoirMap";

const stages = [
  {
    id: "fushimi",
    kicker: "12:07 · Fušimi Inari",
    title: "Brány změnily chůzi v rytmus.",
    text: "Polarsteps zachytil příjezd i cestu po svahu. Z fotografií zůstává opakování oranžové, černé patky bran a lidé, kteří se na chvíli objevují a zase mizí.",
  },
  {
    id: "transition",
    kicker: "Odpoledne · Kjóto → Ósaka",
    title: "Hora se v mapě protáhla v přesun.",
    text: "Skutečná stopa se po 14. hodině obrací na jihozápad. Bez dalšího vysvětlování je vidět, jak se komorní prostor svatyně rozpouští v cestu mezi dvěma městy.",
  },
  {
    id: "osaka",
    kicker: "19:36 · Dótonbori",
    title: "A pak se všechno rozsvítilo.",
    text: "Další zaznamenaný Step už patří večerní Ósace: kanál, nápisy, doprava, jídlo a dav. Stejný den, úplně jiná hustota obrazu.",
  },
] as const;

export function DayMapStory() {
  const [focus, setFocus] = useState<(typeof stages)[number]["id"]>("fushimi");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setFocus(visible.target.getAttribute("data-focus") as typeof focus);
      },
      { rootMargin: "-30% 0px -45%", threshold: [0.1, 0.55] },
    );
    document.querySelectorAll("[data-focus]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="map-story page-shell" aria-label="Příběh dne na mapě">
      <div className="map-story__map">
        <MemoirMap
          variant="day"
          dataUrl="/geo/2026-07-27.geojson"
          focus={focus}
        />
        <p className="map-caption">Skutečná GPS stopa · 27. července · japonský místní čas</p>
      </div>
      <div className="map-story__stages">
        {stages.map((stage, index) => (
          <article
            className={`map-stage ${focus === stage.id ? "is-active" : ""}`}
            data-focus={stage.id}
            key={stage.id}
          >
            <span className="map-stage__index">0{index + 1}</span>
            <p className="eyebrow">{stage.kicker}</p>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
