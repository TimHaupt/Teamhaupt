/**
 * Fachtexte zur Berufshaftpflicht von Kanzleien – eine Quelle für Seite,
 * FAQ-Daten und llms.txt. Beträge am 01.01.2027 im Gesetzestext nachgelesen;
 * nach einer Gesetzesänderung hier Beträge und STAND anpassen.
 */
export const HAFTPFLICHT_STAND = "1. Januar 2027";

export const PFLICHTSUMME_KURZ =
  "Zugelassene Rechtsanwälte und selbstständige Steuerberater müssen sich persönlich mit mindestens 250.000 € je Versicherungsfall versichern. Berufsausübungsgesellschaften brauchen einen eigenen Schutz: je nach Haftung und Größe 500.000 € bis 2,5 Mio. €.";

export const pflichtsummen = [
  { fall: "Persönliche Versicherung", anwalt: "250.000 €", steuer: "250.000 €" },
  {
    fall: "Gesellschaft ohne Haftungsbeschränkung, z. B. GbR",
    anwalt: "500.000 €",
    steuer: "500.000 €",
  },
  {
    fall: "Gesellschaft mit Haftungsbeschränkung, z. B. PartG mbB oder GmbH",
    anwalt: "2,5 Mio. €, bei höchstens zehn Berufsträgern 1 Mio. €",
    steuer: "1 Mio. €",
  },
  {
    fall: "Jahreshöchstleistung",
    anwalt: "mindestens das Vierfache",
    steuer: "mindestens das Vierfache",
  },
];

export const PFLICHTSUMME_HINWEIS =
  "Für Rechtsanwälte gilt die persönliche Pflicht zusätzlich zur Versicherung der Gesellschaft, auch wenn sie angestellt sind. Bei Steuerberatern, die ausschließlich angestellt sind, kann der Schutz über den Arbeitgeber genügen (§ 51 DVStB). Bei Gesellschaften kann die Jahreshöchstleistung höher liegen, weil die Zahl der Gesellschafter mitzählt. Für Kanzleien mit beiden Berufen prüfen wir die Anforderungen im Einzelfall.";

export const haftpflichtQuellen = [
  { name: "§ 51 BRAO", url: "https://www.gesetze-im-internet.de/brao/__51.html" },
  { name: "§ 59n BRAO", url: "https://www.gesetze-im-internet.de/brao/__59n.html" },
  { name: "§ 59o BRAO", url: "https://www.gesetze-im-internet.de/brao/__59o.html" },
  { name: "§ 55f StBerG", url: "https://www.gesetze-im-internet.de/stberg/__55f.html" },
  { name: "§ 51 DVStB", url: "https://www.gesetze-im-internet.de/stbdv/__51.html" },
  { name: "§ 52 DVStB", url: "https://www.gesetze-im-internet.de/stbdv/__52.html" },
  { name: "§ 56 DVStB", url: "https://www.gesetze-im-internet.de/stbdv/__56.html" },
];

export const mindestsummeFrage = {
  q: "Reicht die gesetzliche Mindestsumme aus?",
  a: "Die Mindestsumme erfüllt Ihre Pflicht, sagt aber nichts über Ihr tatsächliches Risiko. Entscheidend ist, welchen Schaden ein einzelner Fehler in Ihrem größten Mandat auslösen kann. Eine versäumte Frist kann schnell mehr kosten als 250.000 €.",
};

export const altfehlerFrage = {
  q: "Wer zahlt, wenn ein alter Fehler erst nach dem Wechsel auffällt?",
  a: "In der Regel der Versicherer, bei dem der Vertrag lief, als der Fehler passierte. Es kommt also auf den Zeitpunkt der Pflichtverletzung an, nicht auf den der Forderung. Bewahren Sie alte Policen deshalb gut auf.",
};

export const beitragsFaktoren = [
  "Zahl der Berufsträger und Honorarumsatz",
  "Tätigkeitsschwerpunkte",
  "Versicherungssumme und Jahreshöchstleistung",
  "Selbstbehalt",
  "Vorschäden",
  "Mitgliedschaft in DAV oder StbV",
];

export const BEITRAG_FAZIT =
  "Einen seriösen Pauschalpreis gibt es deshalb nicht. Mit Ihrem jetzigen Vertrag rechnen wir kostenlos nach.";

export const wechselSchritte = [
  {
    title: "Prüfen",
    text: "Wir vergleichen Summen, Bedingungen und Fristen Ihres Vertrags.",
  },
  {
    title: "Anschluss sichern",
    text: "Erst wenn der neue Schutz verbindlich zugesagt ist, wird der alte Vertrag gekündigt.",
  },
  {
    title: "Kammer informieren",
    text: "Die Versicherer melden Beginn und Ende der Kammer. Steuerberater müssen den Wechsel zusätzlich selbst anzeigen (§ 56 DVStB).",
  },
];

/** Dieselben Inhalte als Frage und Antwort, für strukturierte Daten und llms.txt. */
export const haftpflichtFaqs = [
  {
    q: "Wie hoch muss die Berufshaftpflicht einer Kanzlei sein?",
    a: [
      PFLICHTSUMME_KURZ,
      ...pflichtsummen.map(
        (p) => `${p.fall}: Rechtsanwälte ${p.anwalt}; Steuerberater ${p.steuer}.`,
      ),
      PFLICHTSUMME_HINWEIS,
      `Stand: ${HAFTPFLICHT_STAND}.`,
    ].join(" "),
  },
  mindestsummeFrage,
  {
    q: "Wovon hängt der Beitrag zur Berufshaftpflicht einer Kanzlei ab?",
    a: `Vor allem von diesen Punkten: ${beitragsFaktoren.join("; ")}. ${BEITRAG_FAZIT}`,
  },
  {
    q: "Wie läuft ein Wechsel der Berufshaftpflicht ab?",
    a: wechselSchritte.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join(" "),
  },
  altfehlerFrage,
];
