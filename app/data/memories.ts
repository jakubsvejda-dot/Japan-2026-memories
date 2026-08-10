export type Chapter = {
  number: string;
  title: string;
  dates: string;
  image: string;
  status?: "available" | "future";
};

export const trip = {
  title: "Japan 2026",
  japaneseTitle: "日本の記憶",
  dates: "20. července — 5. srpna 2026",
  people: "Táta · Filip · Nelča",
  intro:
    "Tři lidé, sedmnáct dní a cesta napříč Japonskem — od prvního tokijského večera přes brány v horách až k ostrovům Vnitřního moře.",
};

export const chapters: Chapter[] = [
  {
    number: "I",
    title: "Tokio: první kontakt",
    dates: "21—24 / 07",
    image: "/media/fuji-clouds.webp",
    status: "future",
  },
  {
    number: "II",
    title: "Kjóto: tradiční Japonsko",
    dates: "24—27 / 07",
    image: "/media/fushimi-gates.webp",
    status: "available",
  },
  {
    number: "III",
    title: "Ósaka a Nara",
    dates: "27—30 / 07",
    image: "/media/dotonbori-canal.webp",
    status: "available",
  },
  {
    number: "IV",
    title: "Mijadžima: ostrov a hora",
    dates: "30—31 / 07",
    image: "/media/miyajima-sunset.webp",
    status: "future",
  },
  {
    number: "V",
    title: "Naošima: zpomalit",
    dates: "01—03 / 08",
    image: "/media/naoshima-sea.webp",
    status: "future",
  },
  {
    number: "VI—VII",
    title: "Himedži a Tokio znovu",
    dates: "03—05 / 08",
    image: "/media/himeji-family.webp",
    status: "future",
  },
];

export const day27 = {
  id: "2026-07-27",
  date: "27. července 2026",
  chapter: "Kapitola II → III",
  title: "Z tisíce bran do neonové noci",
  subtitle: "Kjóto → Fušimi Inari → Ósaka → Dótonbori",
  intro:
    "Den, kdy jsme nechali Kjóto za sebou. V poledne nás vedly oranžové brány vzhůru po hoře Inari; večer se kolem nás rozsvítila Ósaka — hlasitá, hustá a úplně jiná.",
  evidence: [
    "Polarsteps: Fušimi Inari, 12:07 místního času",
    "Polarsteps: Ósaka Dótonbori, 19:36 místního času",
  ],
};

export const fushimiFacts = [
  {
    label: "Inari",
    text: "Božstvo spojované původně s rýží a obživou, později také s prosperitou. Fušimi Inari je hlavní svatyní rozsáhlé sítě svatyní Inari v Japonsku.",
  },
  {
    label: "Lišky",
    text: "Kicune tu nejsou samotným božstvem. Jsou neviditelnými posly Inari — proto se jejich kamenné podoby objevují podél cesty.",
  },
  {
    label: "Brány",
    text: "Tori věnovali věřící jako prosbu nebo poděkování nejméně od období Edo. Nápisy na zadní straně zaznamenávají dárce a datum daru.",
  },
  {
    label: "Hora",
    text: "Svatyně nekončí u slavného tunelu bran. Pokračuje po stezkách hory Inari, mezi menšími oltáři a místy považovanými po staletí za posvátná.",
  },
];

export const sources = [
  {
    label: "Fushimi Inari Taisha — Senbon Torii",
    href: "https://inari.jp/en/map/spot_07/",
  },
  {
    label: "Fushimi Inari Taisha — FAQ",
    href: "https://inari.jp/en/faq/",
  },
  {
    label: "Japan National Tourism Organization",
    href: "https://www.japan.travel/en/spot/1128/",
  },
];
