// Minden oldalszöveg itt él CMS-formájú struktúrákban.
// Az adatbázis (Prisma) felülírja ezeket; üres adatbázisnál
// ezek a magyar alapértékek jelennek meg.

export type ClassType = {
  slug: string;
  name: string;
  description: string;
  duration: string;
  level: string;
  image: string;
};

export type Instructor = {
  slug: string;
  name: string;
  focus: string;
  bio: string;
  image: string;
};

export type ScheduleSession = {
  time: string;
  className: string;
  instructor: string;
  spots: number;
};

export type ScheduleDay = {
  day: string;
  sessions: ScheduleSession[];
};

export type StudioEvent = {
  slug: string;
  kind: string;
  date: string;
  title: string;
  description: string;
  image?: string;
  featured?: boolean;
  membersOnly?: boolean;
};

export type MemberVideo = {
  title: string;
  duration: string;
  image: string;
  videoUrl?: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export const nav = [
  { label: "Órák", href: "/#orak" },
  { label: "Oktatók", href: "/#oktatok" },
  { label: "Események", href: "/#esemenyek" },
  { label: "Kapcsolat", href: "/#kapcsolat" },
];

export const hero = {
  headline: "A mozgás",
  headlineItalic: "művészete.",
  subtext:
    "Prémium reformer pilates Budapest szívében: kis csoportos órák, valódi figyelem, és egy tér, ahová jó visszatérni.",
  primaryCta: { label: "Órafoglalás", href: "/#kapcsolat" },
  secondaryCta: { label: "Óráink", href: "/#orak" },
  // Valódi stúdiófelvétel: áttűnésekkel vágott montázs a márkafotózásból.
  videoSrc: "/videos/hero-wide.mp4",
  posterImage: "/stills/poster-hero-wide.jpg",
};

export const about = {
  headline: "Egy stúdió, ahol tényleg figyelnek rád.",
  paragraphs: [
    "A The Pilates Hub egy kis reformer stúdió, egyetlen meggyőződéssel: a mozgás akkor fejlődik, ha valaki valóban figyel. Az óráink kis létszámúak, a korrekciók személyesek, és a haladást abban mérjük, ahogyan érzed magad.",
    "Maga a tér is a módszer része. A boltíves, meleg fényű termek, a csendes anyagok és a gondosan karbantartott reformerek olyan helyet adnak, ahová hétről hétre visszavágysz.",
  ],
  image: "/stills/about-main.jpg",
  imageAlt: "Vendégek edzenek reformereken a stúdió boltíves terme alatt",
  detailImage: "/stills/about-detail.jpg",
  detailImageAlt: "Oktató állítja a reformer rugóit",
};

export const classTypes: ClassType[] = [
  {
    slug: "kezdo-reformer-pilates",
    name: "Kezdő Reformer Pilates",
    description:
      "Azoknak szól, akik most ismerkednek a reformer géppel. Az alapgyakorlatokon keresztül megismerheted a gép működését, miközben a helyes testtartásra, a pontos kivitelezésre és a tudatos mozgásra helyezzük a hangsúlyt. Kiseszközök nélkül zajlik, így magabiztos alapot ad a további fejlődéshez.",
    duration: "50 perc",
    level: "Kezdő",
    image: "/stills/class-foundations.jpg",
  },
  {
    slug: "all-levels-reformer-pilates",
    name: "All Levels Reformer Pilates",
    description:
      "Azoknak ajánlott, akik már rendelkeznek reformer pilates alapismeretekkel. A gyakorlatok egyszerűen módosíthatók, így mindenki a saját edzettségi szintjének megfelelő kihívással dolgozhat. A kiseszközökkel a feladatok könnyíthetők vagy nehezíthetők, a hangsúly végig a helyes kivitelezésen marad.",
    duration: "50 perc",
    level: "Minden szint",
    image: "/stills/class-dynamic.jpg",
  },
  {
    slug: "upper-sculpt",
    name: "Upper Sculpt",
    description:
      "A felsőtest erősítésére helyezi a hangsúlyt, kiemelt figyelemmel a törzsizmokra, a hátra és a karokra. A reformer és a kiseszközök segítségével célzott, mégis ízületkímélő gyakorlatokkal dolgozunk, amelyek javítják a testtartást, növelik az erőt és formálják a felsőtestet.",
    duration: "50 perc",
    level: "Minden szint",
    image: "/stills/video-straps.jpg",
  },
  {
    slug: "kozephalado-reformer-pilates",
    name: "Középhaladó Reformer Pilates",
    description:
      "Azoknak ajánlott, akik már magabiztosan használják a reformer gépet és ismerik az alapgyakorlatokat. A teljes testes edzés során összetettebb feladatokkal és nagyobb kihívást jelentő gyakorlatsorokkal dolgozunk, kiemelt figyelemmel a pontos kivitelezésre és a helyes technikára.",
    duration: "50 perc",
    level: "Középhaladó",
    image: "/stills/about-duo.jpg",
  },
  {
    slug: "halado-reformer-pilates",
    name: "Haladó Reformer Pilates",
    description:
      "Azoknak ajánlott, akik rutinosan használják a reformer gépet. Összetett, dinamikus gyakorlatsorokkal dolgozunk, amelyek nagyfokú testtudatot, precíz kivitelezést és stabilitást igényelnek. Gyakran álló helyzetben, a gépen végezzük a gyakorlatokat, így az egyensúly és a koordináció is kiemelt szerepet kap.",
    duration: "50 perc",
    level: "Haladó",
    image: "/stills/class-private.jpg",
  },
  {
    slug: "full-body-burn",
    name: "Full Body Burn",
    description:
      "Dinamikus, teljes testes reformer óra, amely a pilates alapelveit intenzívebb, folyamatos mozgással ötvözi. Emeli a pulzust, fejleszti az állóképességet és hatékonyan átmozgatja az egész testet. A gyakorlatok minden szinthez igazíthatók, így a lendületesebb edzésre vágyóknak is ajánljuk.",
    duration: "50 perc",
    level: "Minden szint",
    image: "/stills/poster-booking-loop.jpg",
  },
  {
    slug: "glutes-core-reformer",
    name: "Glutes + Core Reformer",
    description:
      "A farizmok és a törzsizmok célzott erősítésére fókuszál. A reformer és a kiseszközök segítségével hatékony, mégis ízületkímélő gyakorlatokkal dolgozunk, amelyek fejlesztik a stabilitást, az erőt és formálják az alsótestet. A gyakorlatok egyéni tudásszinthez igazíthatók.",
    duration: "50 perc",
    level: "Minden szint",
    image: "/stills/about-main.jpg",
  },
  {
    slug: "candlelight-reformer",
    name: "Candlelight Reformer",
    description:
      "Teljes testes reformer óra, amelyet meghitt, gyertyafényes hangulat tesz igazán különlegessé. A kontrollált mozgás és a tudatos légzés segít lelassulni, miközben erősíted és átmozgatod az egész tested. Minden szint számára ajánlott.",
    duration: "50 perc",
    level: "Minden szint",
    image: "/stills/video-candle.jpg",
  },
  {
    slug: "all-levels-mat-pilates",
    name: "All Levels Mat Pilates",
    description:
      "Minden szint számára ajánlott, kezdőknek és gyakorlottabbaknak egyaránt. A talajon végzett gyakorlatok során kiseszközöket is használunk, hogy változatosabb legyen az edzés, és a feladatok könnyíthetők vagy nehezíthetők legyenek. A teljes test átmozgatására, az erő és a testtudat fejlesztésére fókuszál.",
    duration: "50 perc",
    level: "Minden szint",
    image: "/stills/instructor-2.jpg",
  },
  {
    slug: "glutes-core-mat-pilates",
    name: "Glutes + Core Mat Pilates",
    description:
      "A farizmok és a mély törzsizmok erősítésére fókuszál. A célzott gyakorlatsorok javítják a stabilitást, a testtartást és az izomerőt, miközben formálják az alsótestet. A kiseszközök változatossá teszik az edzést, a gyakorlatok minden szinthez igazíthatók.",
    duration: "50 perc",
    level: "Minden szint",
    image: "/stills/video-floor.jpg",
  },
  {
    slug: "kismama-reformer-pilates",
    name: "Kismama Reformer Pilates",
    description:
      "A várandósság alatti biztonságos mozgás támogatására alakítottuk ki: az alsótest, a hát és a karok erősítésére fókuszál, nyugodt tempóban, kiemelt figyelemmel a helyes technikára és a komfortérzetre. Az első trimeszterben nem ajánlott; a további trimeszterekben kizárólag orvosi engedéllyel vehető igénybe.",
    duration: "50 perc",
    level: "Kismama",
    image: "/stills/class-prenatal.jpg",
  },
];

export const instructors: Instructor[] = [
  {
    slug: "dori",
    name: "Dóri",
    focus: "Fitness instruktor, reformer pilates oktató",
    bio: "A pilatesben találtam meg azt a mozgásformát, amely egyszerre erősít, fejleszt és feltölt, testileg és lelkileg is. Az óráimon a core és a farizom erősítésén van a hangsúly, a helyes kivitelezéssel és a tudatos fejlődéssel. Olyan közösséget szeretnék, ahová jó tartozni, ahol mindenki önmaga lehet, és örömmel tér vissza.",
    image: "/stills/instructor-dori.webp",
  },
  {
    slug: "bogi",
    name: "Bogi",
    focus: "STOTT pilates oktató, öt nyelven",
    bio: "Az óráimon a precizitás, a helyes kivitelezés és a jó hangulat kéz a kézben járnak. Egy dolgot megígérhetek: addig nem engedlek le a reformerről, amíg nem érzed, hogy kihoztad magadból a legtöbbet. Magyar mellett angol, spanyol, olasz és portugál nyelven is tartok órákat.",
    image: "/stills/instructor-bogi.webp",
  },
  {
    slug: "szonja",
    name: "Szonja",
    focus: "Talaj- és reformer pilates",
    bio: "Táncos, küzdősportos és korcsolyás múlt után három éve találtam rá a reformer pilatesre, előbb vendégként, majd oktatóként. Az óráimon a teljes testet átmozgatjuk, különös hangsúllyal a törzsizmokra és a tartásra. Célom, hogy mindenki a saját szintjén fejlődjön, jó hangulatban.",
    image: "/stills/instructor-szonja.webp",
  },
  {
    slug: "laura",
    name: "Laura",
    focus: "Reformer pilates, mobilitás és erő",
    bio: "Több mint három éve oktatok reformer pilatest, versenyszerű akrobatikus sportmúlttal. Az óráim intenzívek, az izomláz szinte garantált, de minden gyakorlatot kontrolláltan és biztonságosan végzünk. A mobilitás és a nyújtás nálam ugyanolyan fontos, mint az erősítés.",
    image: "/stills/instructor-laura.webp",
  },
];

export const schedule: ScheduleDay[] = [
  {
    day: "Hétfő",
    sessions: [
      { time: "07:30", className: "Reformer Alapok", instructor: "Bogi", spots: 3 },
      { time: "12:15", className: "Dinamikus Reformer", instructor: "Laura", spots: 5 },
      { time: "18:00", className: "Dinamikus Reformer", instructor: "Dóri", spots: 2 },
    ],
  },
  {
    day: "Kedd",
    sessions: [
      { time: "08:00", className: "Talaj Pilates", instructor: "Szonja", spots: 4 },
      { time: "17:30", className: "Reformer Alapok", instructor: "Bogi", spots: 6 },
      { time: "19:00", className: "Dinamikus Reformer", instructor: "Laura", spots: 1 },
    ],
  },
  {
    day: "Szerda",
    sessions: [
      { time: "07:30", className: "Dinamikus Reformer", instructor: "Dóri", spots: 4 },
      { time: "12:15", className: "Reformer Alapok", instructor: "Szonja", spots: 7 },
      { time: "18:00", className: "Talaj Pilates", instructor: "Szonja", spots: 3 },
    ],
  },
  {
    day: "Csütörtök",
    sessions: [
      { time: "08:00", className: "Reformer Alapok", instructor: "Bogi", spots: 5 },
      { time: "17:30", className: "Dinamikus Reformer", instructor: "Laura", spots: 2 },
    ],
  },
  {
    day: "Péntek",
    sessions: [
      { time: "07:30", className: "Dinamikus Reformer", instructor: "Dóri", spots: 6 },
      { time: "12:15", className: "Talaj Pilates", instructor: "Szonja", spots: 4 },
      { time: "16:30", className: "Reformer Alapok", instructor: "Bogi", spots: 8 },
    ],
  },
  {
    day: "Szombat",
    sessions: [
      { time: "09:00", className: "Dinamikus Reformer", instructor: "Laura", spots: 3 },
      { time: "10:30", className: "Reformer Alapok", instructor: "Szonja", spots: 5 },
    ],
  },
];

export const events: StudioEvent[] = [
  {
    slug: "gerinc-mobilitas-workshop",
    kind: "Workshop",
    date: "2026. július 26.",
    title: "A mozgékony gerinc",
    description:
      "Háromórás elmélyülés a gerinc mobilitásában a reformeren, Laura vezetésével. Tizenkét hely, utána tea.",
    image: "/stills/event-candlelight.jpg",
    featured: true,
  },
  {
    slug: "nyilt-este",
    kind: "Közösségi alkalom",
    date: "2026. augusztus 8.",
    title: "Nyílt este új arcoknak",
    description:
      "Laza ismerkedés a stúdióval a vendégeink barátai számára. Ingyenes, regisztrációhoz kötött.",
  },
  {
    slug: "gyertyafenyes-flow",
    kind: "Tagoknak",
    date: "2026. augusztus 22.",
    title: "Gyertyafényes esti flow",
    description:
      "Zárt, gyertyafényes esti óra kizárólag tagjainknak, a nap végi lecsendesedésre.",
    membersOnly: true,
  },
];

export const membersOnly = {
  eyebrow: "Tagoknak",
  headline: "A stúdió, bárhol is vagy.",
  body: "Tagjaink zárt videótárat kapnak: a stúdióban forgatott edzésfilmeket és oktatóanyagokat, valamint meghívást a csak tagoknak szóló eseményekre.",
  videos: [
    {
      title: "Reggeli reformer flow Lillával",
      duration: "24 perc",
      image: "/stills/video-candle.jpg",
    },
    {
      title: "Alapok: légzés és a powerhouse",
      duration: "18 perc",
      image: "/stills/video-straps.jpg",
    },
    {
      title: "Regeneráló gerinc-sor, hétről hétre",
      duration: "31 perc",
      image: "/stills/video-floor.jpg",
    },
  ] as MemberVideo[],
  cta: { label: "Belépés tagoknak", href: "/tagsag" },
};

export const faqs: Faq[] = [
  {
    question: "Sosem csináltam még pilatest. Hol kezdjem?",
    answer:
      "Kezdd a Reformer Alapok órával. Az óra nyugodt tempóban halad, és az oktatód veled együtt állítja be a gépet, mielőtt elkezdenétek.",
  },
  {
    question: "Mit hozzak magammal?",
    answer:
      "Kényelmes ruhát, amiben jól mozogsz, és csúszásgátló zoknit, amit a stúdióban is tudsz vásárolni. Vizet és törölközőt mi adunk.",
  },
  {
    question: "Hogyan működik a foglalás?",
    answer:
      "Az órákra a Motibro foglalási rendszerében tudsz jelentkezni, a Foglalás gomb egyenesen oda visz. Lemondani az óra előtt 12 óráig ingyenesen lehet.",
  },
  {
    question: "Edzhetek várandósan?",
    answer:
      "Igen. A Kismama Pilates óráinkat minden trimeszterre terveztük, és képzett specialista vezeti őket. Foglaláskor kérjük, jelezd, hányadik hétben jársz.",
  },
  {
    question: "Mit jelent a tagság?",
    answer:
      "A regisztráció ingyenes. A tagságot a stúdió adja kiemelt vendégeinek: a tagok zárt videótárat és csak nekik szóló eseményeket kapnak.",
  },
];

export const contact = {
  headline: "Gyere el hozzánk.",
  address: ["Király utca 26.", "1061 Budapest"],
  email: "hello@thepilateshub.hu",
  phone: "+36 30 847 1928",
  hours: [
    { days: "Hétfő - péntek", time: "07:00 - 20:00" },
    { days: "Szombat", time: "09:00 - 13:00" },
    { days: "Vasárnap", time: "Zárva" },
  ],
  image: "/stills/contact-mirror.jpg",
  imageAlt: "A stúdió boltíves tükre friss virágokkal",
};

export const footer = {
  tagline: "Butik reformer pilates stúdió Budapesten.",
  newsletterNote: "Rövid havi levél mozgásról, órákról és stúdióhírekről.",
  legal: "© 2026 The Pilates Hub. Minden jog fenntartva.",
};

export const mantra = ["Lélegezz", "Erősödj", "Töltődj", "Térj vissza"];

// A Motibro foglalórendszer beágyazási URL-je; az adminban állítható.
export const motibro = { url: "" };
