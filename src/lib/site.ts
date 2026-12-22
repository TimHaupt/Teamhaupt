export const site = {
  name: "Tim Haupt",
  legalName: "HDI Generalvertretung Tim Haupt",
  street: "Johannesstr. 62–64",
  zip: "99084",
  city: "Erfurt",
  phone: "0361 56 53 660",
  phoneHref: "tel:+493615653660",
  /** WhatsApp-Nummer (eigene Durchwahl, vom Inhaber genannt 08/2026). */
  whatsapp: "0361 56 53 661",
  whatsappHref: "https://wa.me/493615653661",
  email: "agentur-tim-haupt@hdi.de",
  emailHref: "mailto:agentur-tim-haupt@hdi.de",
  url: "https://www.tim-haupt.de",
} as const;

export const nav = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Kanzleien", href: "/kanzleien" },
  { label: "Heilberufe", href: "/heilberufe" },
  { label: "Cyberschutz", href: "/cybersecurity" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export const openingHours = [
  { day: "Montag – Donnerstag", time: "09:00 – 18:00 Uhr" },
  { day: "Freitag", time: "09:00 – 16:00 Uhr" },
  { day: "Samstag – Sonntag", time: "Geschlossen" },
] as const;

/**
 * Kompaktform der Telefonzeiten fuer CTAs und Kacheln.
 * Haendisch synchron zu openingHours halten – die Kurzschreibweise
 * (Mo–Do statt "Montag – Donnerstag") laesst sich nicht sauber ableiten.
 */
export const phoneHoursCompact = "Mo–Do 9–18 Uhr, Fr 9–16 Uhr";

/** Zusatz zu den Oeffnungszeiten – so auf der HDI-Betreuerseite gelistet. */
export const openingHoursNote = "Sowie nach Vereinbarung";

/**
 * Social-Profile. Quelle: die eigene HDI-Betreuerseite
 * (hdi.de/betreuer/tim-haupt, Stand 08/2026). Agentur- und Inhaber-Profile
 * getrennt, damit Schema.org `sameAs` sauber zuordnen kann.
 */
export const social = {
  agentur: {
    facebook: "https://www.facebook.com/HDI.TimHaupt/",
    instagram: "https://www.instagram.com/hdierfurt/",
  },
  inhaber: {
    linkedin: "https://www.linkedin.com/in/tim-haupt/",
    xing: "https://www.xing.com/profile/Tim_Haupt4",
  },
} as const;

/** Google-Maps-Ziel der Agentur – eine Quelle fuer alle Anfahrt-Links. */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.street}, ${site.zip} ${site.city}`,
)}`;

/**
 * Persönliche Schadenmanagerin. Während ihrer Elternzeit (2027) laufen
 * Schäden über den jeweiligen Ansprechpartner und die Zentrale; ihre
 * Durchwahl ist auf die Zentrale umgeleitet. Bei ihrer Rückkehr die
 * Texte zurückdrehen (Commit „Swenja in Elternzeit“).
 */
export const schadenmanagerin = {
  name: "Swenja-Elisè Möller",
  role: "Ihre persönliche Schadenmanagerin",
  status: "aktuell in Elternzeit",
} as const;


export type Service = {
  slug: string;
  icon: string;
  title: string;
  tag: string;
  teaser: string;
  bullets: string[];
  featured?: boolean;
  /**
   * Weiterfuehrender Satz mit Link auf eine eigene Themenseite, auf
   * /leistungen unter den Stichpunkten. Ein Link im Fliesstext zaehlt fuer
   * Suchmaschinen mehr als einer in Navigation oder Fusszeile.
   */
  weiter?: { text: string; link: string; href: string };
};

export const services: Service[] = [
  {
    slug: "privat",
    icon: "Home",
    title: "Privat & Familie",
    tag: "Privat",
    teaser:
      "Haftpflicht, Hausrat, Wohngebäude und mehr – clever gebündelt, damit Sie und Ihre Liebsten in jeder Situation abgesichert sind.",
    bullets: [
      "Privathaftpflicht",
      "Hausrat & Wohngebäude",
      "Rechtsschutz",
      "Unfall & Berufsunfähigkeit",
    ],
  },
  {
    slug: "unternehmen",
    icon: "Building2",
    title: "Für Ihr Unternehmen",
    tag: "Gewerbe",
    teaser:
      "Modularer Firmenschutz für kleine und mittelständische Betriebe – auf Ihre Branche und Ihren Alltag zugeschnitten.",
    bullets: [
      "Betriebshaftpflicht",
      "Inhalts- & Sachversicherung",
      "Betriebsunterbrechung",
      "Firmenrechtsschutz",
    ],
    weiter: {
      text: "Legt ein Cyberangriff Ihre IT lahm, steht auch der Betrieb still. Was dann passiert und was die Versicherung übernimmt, erklären wir unter",
      link: "Cyberschutz für Unternehmen",
      href: "/cybersecurity",
    },
  },
  {
    slug: "vorsorge",
    icon: "TrendingUp",
    title: "Vorsorge & Zukunft",
    tag: "Vorsorge",
    teaser:
      "Wir planen Ihre Altersvorsorge renditeorientiert und flexibel – verständlich erklärt, ohne Fachchinesisch.",
    bullets: [
      "Betriebliche Altersvorsorge",
      "Private Rentenversicherung",
      "Fondspolicen & ETF-Rente",
      "Berufsunfähigkeit",
    ],
    weiter: {
      text: "Ab 2027 löst ein gefördertes Depot die Riester-Rente ab. Wie viel Zulage Ihnen zusteht und was mit Ihrem alten Vertrag passiert, steht auf unserer Seite zum",
      link: "Altersvorsorgedepot",
      href: "/altersvorsorgedepot",
    },
  },
  {
    slug: "kfz",
    icon: "Car",
    title: "Mobilität & Kfz",
    tag: "Mobilität",
    teaser:
      "Faire Kfz-Tarife mit schneller Schadenhilfe. Wir finden den Schutz, der zu Ihrem Fahrzeug und Budget passt.",
    bullets: ["Haftpflicht", "Teil- & Vollkasko", "Schutzbrief", "Schnelle Schadenhilfe"],
    weiter: {
      text: "Wann sich ein Wechsel lohnt, was den Beitrag bestimmt und wie Sie in wenigen Minuten ein Angebot bekommen, steht auf unserer Seite zur",
      link: "Kfz-Versicherung",
      href: "/kfz-versicherung",
    },
  },
  {
    slug: "gesundheit",
    icon: "HeartPulse",
    title: "Gesundheit & Zähne",
    tag: "Gesundheit",
    teaser:
      "Top-Versorgung beim Zahnarzt ohne Kostenschock – die Zahnzusatzversicherung der DKV schließt die Lücke der Kasse.",
    bullets: ["Zahnersatz & Implantate", "Kieferorthopädie", "Prophylaxe", "Krankenzusatz"],
  },
  {
    slug: "kanzleien",
    icon: "Scale",
    title: "Steuerberater & Anwälte",
    tag: "Spezialgebiet",
    featured: true,
    teaser:
      "Unser Spezialgebiet: maßgeschneiderter Schutz für Kanzleien – mit echtem Fachwissen und Sonderkonditionen für DAV- und StbV-Mitglieder.",
    bullets: [
      "Vermögensschadenhaftpflicht",
      "Büro- & Kanzleiversicherung",
      "Cyber-Schutz für Kanzleien",
      "Sonderkonditionen DAV & StbV",
    ],
  },
];

export const advantages = [
  {
    icon: "Smile",
    title: "Ein Name, keine Ticketnummer",
    text: "Sie rufen an und sprechen mit jemandem, der Ihre Verträge bereits kennt. Kein Erklären von vorn, kein Weiterverbinden.",
  },
  {
    icon: "Compass",
    title: "Beratung, die auch abrät",
    text: "Wir prüfen, was Sie wirklich brauchen. Wenn ein bestehender Vertrag gut ist, sagen wir das – auch wenn wir daran nichts verdienen.",
  },
  {
    icon: "Zap",
    title: "Im Schadensfall an Ihrer Seite",
    text: "Eine feste Schadenmanagerin übernimmt Ihren Fall und bleibt dran, bis er geklärt ist. Während ihrer Elternzeit übernimmt Ihr Ansprechpartner im #TeamHaupt.",
  },
  {
    icon: "ShieldCheck",
    title: "Konzernstärke, Agenturservice",
    text: "Im Hintergrund die Leistungsfähigkeit der HDI, im Vordergrund ein festes Team in Erfurt, das Sie beim Namen kennt.",
  },
] as const;

export const steps = [
  {
    n: "01",
    title: "Kennenlernen",
    text: "In einem unverbindlichen Gespräch hören wir zu und verstehen Ihre Situation und Wünsche.",
  },
  {
    n: "02",
    title: "Bedarf prüfen",
    text: "Wir analysieren ehrlich, was Sie wirklich brauchen – und was nicht. Transparent und nachvollziehbar.",
  },
  {
    n: "03",
    title: "Entspannt abgesichert",
    text: "Sie erhalten eine klare Empfehlung und einen festen Ansprechpartner für alles Weitere.",
  },
] as const;

/**
 * Bewertungen bei ProvenExpert.
 *
 * ACHTUNG: Diese Werte sind eine Momentaufnahme (abgerufen am 30.09.2026) und
 * aktualisieren sich nicht von selbst. Bei neuen Bewertungen hier nachziehen,
 * sonst steht auf der Seite eine veraltete Zahl – das faellt Kunden auf, die
 * dem Link folgen. Quelle: das verlinkte Profil.
 */
export const provenExpert = {
  rating: 4.89,
  count: 208,
  /** Anteil der Kunden, die weiterempfehlen – gleiche Pflegepflicht wie rating/count. */
  recommendationRate: 99,
  profileUrl:
    "https://www.provenexpert.com/de-de/hdi-generalvertretung-tim-haupt/",
} as const;

/**
 * Schadenmeldung ueber die eigene Strecke in Admiral: Sie fragt selbst ab, was
 * passiert ist (Auto, Wasser, Sturm, Einbruch, Fahrrad, Haftpflicht,
 * Sonstiges). Ersetzt die frueheren Flixcheck-Formulare, die je Aufruf Geld
 * kosteten.
 */
export const schadenMelden = {
  href: "https://admiral.tim-haupt.de/schaden-melden",
  text: "Schritt für Schritt, rund um die Uhr – mit Fotos und Sofort-Hilfe",
} as const;

/** Sparten fuer die Liste auf Start- und Kontaktseite – alle fuehren auf dieselbe Strecke. */
export const schadenArten = [
  "Kfz-Schaden",
  "Privathaftpflicht",
  "Hausrat",
  "Wohngebäude",
  "Sonstiger Schaden",
] as const;

/**
 * Kundenservice-Seite in Admiral (Ersatz fuer Linktree): Schaden melden, Daten
 * aendern, Termine, Chat. Gepflegt wird sie in Admiral unter Einstellungen ›
 * Linkseite; die Website verlinkt nur dorthin.
 */
export const kundenserviceUrl = "https://admiral.tim-haupt.de/links";

export const selfservice = [
  {
    icon: "FileWarning",
    title: "Schaden melden",
    text: "Formular für Kfz, Hausrat, Haftpflicht und Gebäude – rund um die Uhr.",
    href: "#schaden",
    internal: true,
  },
  {
    icon: "PencilLine",
    title: "Daten ändern",
    text: "Umzug, neuer Name, neue Bankverbindung oder Kontaktdaten in zwei Minuten mitteilen.",
    href: "https://admiral.tim-haupt.de/daten-aendern",
  },
  {
    icon: "LayoutDashboard",
    // „Mein HDI“ heisst inzwischen „HDI Kundenwelt“; die alte Login-Adresse
    // leitet nur noch auf eine Werbeseite um.
    title: "HDI Kundenwelt",
    text: "Ihre Verträge und Dokumente im Kundenportal der HDI.",
    href: "https://www.hdi.de/kundenwelt",
  },
] as const;

/**
 * Team – Buchungslinks fuehren auf die Terminseiten in Admiral
 * (admiral.tim-haupt.de/termin/<name>).
 */
export type Member = {
  name: string;
  role: string;
  /** Schwerpunkt, auf der Teamseite hinter dem Pipe-Zeichen gefuehrt */
  focus?: string;
  photo: string;
  booking?: string;
  email?: string;
  phone?: string;
  /** Kurzer Hinweis auf dem Foto, z. B. bei längerer Abwesenheit. */
  hinweis?: string;
  /**
   * Kein Mensch. Wird auf der Karte deutlich ausgewiesen, damit niemand
   * glaubt, hier einen Menschen zu erreichen – und weil das Portraet
   * KI-generiert ist.
   */
  digital?: boolean;
};

export const team: Member[] = [
  {
    name: "Tim Haupt",
    role: "Inhaber",
    focus: "Firmen und Freiberufler",
    photo: "/img/team/tim-haupt.jpg",
    booking: "https://admiral.tim-haupt.de/termin/tim-haupt",
    phone: "0361 56 53 660",
  },
  {
    name: "Swenja-Elisè Möller",
    role: "Schadenmanagerin",
    focus: "Kundenservice",
    photo: "/img/team/swenja-moeller-2026b.jpg",
    // Elternzeit 2027: Terminlink, Durchwahl und E-Mail ruhen bis zur Rückkehr.
    hinweis: "In Elternzeit",
  },
  {
    name: "Nancy Richter",
    role: "Büroleitung",
    focus: "Kundenservice",
    photo: "/img/team/nancy-richter.jpg",
    phone: "0361 56 53 664",
  },
  {
    name: "Kathrin Severin",
    role: "Kundenberaterin",
    focus: "Heilberufe und Privatversicherungen",
    photo: "/img/team/kathrin-severin.jpg",
    booking: "https://admiral.tim-haupt.de/termin/kathrin-severin",
    phone: "0361 56 53 676",
  },
  {
    name: "Lisa Lübke",
    role: "Kundenberaterin",
    focus: "Vorsorge & Privatversicherungen",
    photo: "/img/team/lisa-luebke.jpg",
    booking: "https://admiral.tim-haupt.de/termin/lisa-luebke",
    phone: "0361 56 53 667",
  },
  {
    name: "Frederic Loll",
    role: "Kundenberater",
    focus: "Vorsorge & Privatversicherungen",
    photo: "/img/team/frederic-loll.jpg",
    booking: "https://admiral.tim-haupt.de/termin/frederic-loll",
    phone: "0361 56 53 668",
  },
  {
    name: "Amanuel Tekeste",
    role: "Kundenberater",
    focus: "Firmen und Privatversicherungen",
    photo: "/img/team/amanuel-tekeste.jpg",
    booking: "https://admiral.tim-haupt.de/termin/amanuel-tekeste",
    phone: "0361 56 53 674",
  },
  {
    name: "Philip Schmidt",
    role: "Kundenberater",
    focus: "Privatversicherungen",
    photo: "/img/team/philip-schmidt.jpg",
    phone: "0361 56 53 663",
  },
  {
    name: "Mira",
    role: "Digitale KI-Assistentin",
    focus: "Beantwortet Standardfragen rund um die Uhr",
    photo: "/img/team/mira.jpg",
    digital: true,
  },
];

/**
 * Anzahl der Menschen im Team – Mira ist eine KI und zaehlt nicht mit.
 * Alle sichtbaren Angaben leiten sich hiervon ab, damit beim Ausscheiden
 * einer Person nicht vier Stellen einzeln nachgezogen werden muessen.
 */
/**
 * Person aus `team` nachschlagen. Wirft beim Build, wenn der Name nicht
 * (mehr) existiert – besser ein roter Build als ein stiller toter Button.
 */
export function member(name: string): Member {
  const found = team.find((m) => m.name === name);
  if (!found) throw new Error(`Unbekanntes Teammitglied: ${name}`);
  return found;
}

/**
 * Buchungslink einer Person. Wirft, wenn sie keinen hat – Seiten, die
 * gezielt auf einen Kalender verlinken, sollen beim Build scheitern statt
 * einen Button ins Leere zu rendern.
 */
export function bookingUrl(name: string): string {
  const { booking } = member(name);
  if (!booking) throw new Error(`Kein Buchungslink für ${name} hinterlegt`);
  return booking;
}

export const teamSize = team.filter((m) => !m.digital).length;

/** Teamgroesse ausgeschrieben, fuer Fliesstext. */
export const teamSizeWord =
  ["null", "eine", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"][
    teamSize
  ] ?? String(teamSize);

/**
 * Kennzahlen von tim-haupt.de übernommen (Stand: Startseite der Altsite).
 * Bei Aktualisierung bitte auch das Bezugsjahr mitpflegen – Zahlen ohne
 * Zeitbezug sind werblich angreifbar.
 *
 * Steht bewusst NACH `team`: die Teamgroesse wird daraus abgeleitet, damit
 * Kennzahl, Fliesstext und Teamraster nicht auseinanderlaufen.
 */
export const stats = [
  {
    value: "1.193.144 €",
    label: "Schäden für unsere Kunden reguliert",
    note: "im Jahr 2025",
  },
  {
    value: "5.000+",
    label: "Privat- und Firmenkunden",
    note: "vertrauen uns",
  },
  {
    value: String(teamSize),
    label: "Köpfe im Team",
    note: "IHK-Ausbildung",
  },
];

/**
 * ECHTE Kundenstimmen hier eintragen — erfundene Referenzen sind rechtlich
 * angreifbar (UWG) und zerstören genau das Vertrauen, das sie schaffen sollen.
 * Solange `quote` leer ist, blendet die Startseite die Sektion automatisch aus.
 * Für die Veröffentlichung braucht es die schriftliche Freigabe der genannten Person.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Tim Haupt erklärt alles wirklich super verständlich! Sogar für Leute, die nicht so viel mit Versicherungen am Hut haben.",
    name: "Tino Mangner",
    role: "Geschäftsführer, Cineblock Verkehrssicherung Hessen GmbH",
  },
];

/** Bausteine der Kanzleiabsicherung – von der Seite „Steuerberater und Rechtsanwälte". */
export type Baustein = { title: string; text: string; highlight?: string };

export const kanzleiBausteine: Baustein[] = [
  {
    title: "Berufshaftpflicht",
    text: "Ihre Expertise und das Vertrauen Ihrer Mandanten sind das Fundament der Kanzlei. Wir sichern es ab – mit Sonderkonditionen für Mitglieder von DAV und StbV.",
    highlight: "Sonderkonditionen DAV & StbV",
  },
  {
    title: "Cybersecurity",
    text: "Mandantendaten sind das sensibelste Gut einer Kanzlei. Inklusive Präventionspaket und DSGVO-Schulungen für Ihr Team.",
  },
  {
    title: "Kanzlei-Inhaltsversicherung",
    text: "Schutz für Kanzleiräume, Einrichtung, Akten und entgangene Honorare – branchenspezifisch statt von der Stange.",
  },
  {
    title: "Rechtsschutz",
    text: "Umfassender Rechtsschutz für den Kanzleibetrieb – mit exklusivem Steuerberaterrechtsschutz inklusive Strafrechtsschutz.",
  },
  {
    title: "Betriebshaftpflicht",
    text: "Schutz vor Ansprüchen, die den Kanzleibetrieb und im Ernstfall auch Ihre persönliche Existenz gefährden können.",
  },
  {
    title: "Vorsorge fürs Team",
    text: "Betriebliche Altersvorsorge und Zusatzversicherungen binden qualifizierte Mitarbeitende langfristig an Ihre Kanzlei.",
  },
];

/**
 * Bausteine der Heilberufe-Absicherung – von der Seite /heilberufe.
 * Inhalte beschreiben das Leistungsangebot der Agentur (Schwerpunkt von
 * Kathrin Severin laut Teamseite). Bewusst ohne Kennzahlen-Behauptungen –
 * anders als bei /kanzleien liegen hier keine belegten Zahlen vor.
 */
export const heilberufeBausteine: Baustein[] = [
  {
    title: "Berufshaftpflicht für Heilberufe",
    text: "Der Kern jeder Absicherung im Gesundheitswesen – abgestimmt auf Fachrichtung, Tätigkeitsumfang und Anstellungsverhältnis.",
  },
  {
    title: "Praxisinventar & Elektronik",
    text: "Behandlungseinheiten, Diagnostik und IT sind teuer. Wir sichern Einrichtung und Geräte gegen Schäden und Ausfall ab.",
  },
  {
    title: "Praxisausfall",
    text: "Wenn die Praxis stillsteht, laufen Miete und Gehälter weiter. Die Ausfallversicherung fängt den Umsatzverlust auf.",
  },
  {
    title: "Cyber-Schutz & Patientendaten",
    text: "Patientendaten gehören zu den sensibelsten Daten überhaupt. Absicherung gegen Angriffe und Datenpannen – inklusive Prävention.",
  },
  {
    title: "Berufsunfähigkeit",
    text: "Wer mit den eigenen Händen behandelt, sollte die eigene Arbeitskraft zuerst absichern – möglichst früh und passend zum Fachgebiet.",
  },
  {
    title: "Team & betriebliche Vorsorge",
    text: "Gute MFA und Pflegekräfte sind rar. Betriebliche Altersvorsorge und Zusatzleistungen helfen, Ihr Team zu halten.",
  },
];

/**
 * Bausteine des HDI Cyberschutzes – Seite /cybersecurity.
 *
 * Quelle: HDI Versicherung AG, „Cyberversicherung Produktprofil" (Formular
 * 7003001124-202406) und „Reale Sicherheit in der digitalen Welt"
 * (7003001125-202210). Sublimits und Fristen bei neuer Bedingungsfassung
 * nachziehen – die Seite nennt sie im Klartext.
 */
export const cyberBausteine: Baustein[] = [
  {
    title: "Prävention mit Perseus",
    text: "Online-Trainings, simulierte Phishingmails und ein Sicherheits-Dashboard für Ihr Team. Für Kunden der Cyberversicherung kostenfrei enthalten – und der Hebel, mit dem Sie Ihren Selbstbehalt senken.",
    highlight: "Kostenfrei enthalten",
  },
  {
    title: "Soforthilfe im Notfall",
    text: "Cyberschaden-Hotline rund um die Uhr, auch beim bloßen Verdacht. Die ersten 90 Minuten werden nicht auf den Selbstbehalt angerechnet, der IT-Sicherheitsdienstleister ist binnen 24 Stunden vor Ort.",
    highlight: "24 / 7 / 365",
  },
  {
    title: "Forensik & Krisenmanagement",
    text: "Aufklärung des Vorfalls, Krisenkommunikation und PR, Benachrichtigung von Betroffenen und Datenschutzbehörden, Schwachstellenanalyse. Liegt am Ende gar kein Versicherungsfall vor, trägt die HDI die Kosten trotzdem.",
  },
  {
    title: "Wiederherstellung",
    text: "Daten, Software, Netzwerke und Webseiten wiederherstellen, Schadsoftware entfernen. Beschädigte oder zerstörte Hardware ist bis 250.000 Euro mitversichert.",
  },
  {
    title: "Betriebsunterbrechung",
    text: "Entgangener Betriebsgewinn und fortlaufende Kosten, wenn nichts mehr läuft – ab 12 Stunden Wartezeit, für längstens sechs Monate. Cloud-Ausfall und technische Störungen lassen sich zusätzlich einschließen.",
  },
  {
    title: "Drittschäden",
    text: "Prüfung, Abwehr und Regulierung der Ansprüche Dritter, Verteidigung im Datenschutzverfahren, Vertragsstrafen und Bußgelder wegen Datenschutzverletzungen bis 250.000 Euro.",
  },
];

/** Weitere Leistungen jenseits der sechs Hauptbereiche. */
export const weitereLeistungen = [
  "Rechtsschutzversicherung – privat und gewerblich (Privat, Beruf, Verkehr, Immobilien)",
  "Fondsanlagen",
  "Krankenzusatzversicherungen – stationär und ambulant, z. B. Brillenversicherung",
  "Pflege- und Sterbegeldversicherung",
  "Rundum-Versicherungscheck bestehender Verträge",
] as const;

/** Pflichtangaben – übernommen aus dem Impressum der bisherigen Seite. */
export const legal = {
  vermittlerNr: "D-DU96-AJJ6T-38",
  finanzanlagenNr: "D-W-145-EXTG-13",
  erlaubnisbehoerde: [
    "Stadtverwaltung Erfurt",
    "Bürgermeister-Wagner-Str. 1",
    "99084 Erfurt",
  ],
  registerbehoerde: [
    "Industrie- und Handelskammer Erfurt",
    "Arnstädter Str. 34",
    "99096 Erfurt",
  ],
  vertretene:
    "HDI Versicherung AG, HDI Global SE, HDI Global Specialty SE, HDI Lebensversicherung AG, HDI Pensionsfonds AG, HDI Pensionskasse AG sowie die Kooperationspartner ROLAND Rechtsschutz-Versicherungs-AG, ROLAND Schutzbrief-Versicherung AG, Atradius Kreditversicherung, DKV Deutsche Krankenversicherung AG und IDEAL Lebensversicherung a.G.",
  finanzanlagenHinweis:
    "Im Bereich der Finanzanlagen werden ausschließlich Vermittlungs- oder Beratungsleistungen für Produkte der Ampega Investment GmbH erbracht.",
} as const;

export const faqs = [
  {
    q: "Was kostet eine Beratung bei Ihnen?",
    a: "Nichts. Das Erstgespräch und die Bedarfsanalyse sind für Sie kostenlos und unverbindlich. Sie entscheiden danach in Ruhe, ob und was Sie abschließen möchten.",
  },
  {
    q: "Ich bin schon woanders versichert. Lohnt sich ein Wechsel?",
    a: "Das prüfen wir ehrlich für Sie. Wir schauen uns Ihre bestehenden Verträge an und sagen Ihnen offen, wo Sie gut aufgestellt sind und wo es Lücken oder Sparpotenzial gibt – auch wenn das Ergebnis lautet: Bleiben Sie, wo Sie sind.",
  },
  {
    q: "Was passiert, wenn ich einen Schaden habe?",
    a: "Sie melden sich direkt bei uns – telefonisch, per E-Mail oder online. Normalerweise übernimmt Ihre persönliche Schadenmanagerin Swenja; während ihrer Elternzeit begleitet Sie Ihr Ansprechpartner im #TeamHaupt bis zur Lösung. Kein Callcenter, keine Warteschleife.",
  },
  {
    q: "Warum sind Sie auf Kanzleien spezialisiert?",
    a: "Steuerberater und Rechtsanwälte haben besondere Haftungsrisiken, die man wirklich verstehen muss. Wir haben uns über Jahre in dieses Feld eingearbeitet und können Mitgliedern von DAV und StbV zusätzlich Sonderkonditionen anbieten.",
  },
  {
    q: "Kann ich mich auch online oder telefonisch beraten lassen?",
    a: "Selbstverständlich. Wir beraten Sie gern persönlich in Erfurt, telefonisch oder per Videocall – ganz wie es Ihnen am besten passt.",
  },
] as const;
