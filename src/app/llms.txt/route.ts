import { haftpflichtFaqs, haftpflichtQuellen } from "@/app/kanzleien/haftpflicht";
import {
  faqs,
  openingHours,
  provenExpert,
  schadenmanagerin,
  services,
  site,
  stats,
  team,
} from "@/lib/site";
import {
  AMPEGA_ONLINE,
  EINZAHLUNG_MAX,
  FOERDERHOECHSTBEITRAG,
  KINDERZULAGE,
  MAX_GRUNDZULAGE,
  MINDESTBEITRAG,
  QUELLEN,
  STAND_LANG,
  STARTBONUS,
  euro,
} from "@/app/altersvorsorgedepot/foerderung";

/**
 * /llms.txt – kompakte, maschinenlesbare Zusammenfassung der Agentur.
 *
 * Eine noch junge Konvention: KI-Assistenten sollen die wichtigsten Fakten
 * finden, ohne sich durch Layout und Markup arbeiten zu muessen. Bewusst aus
 * denselben Daten erzeugt wie die Website – so kann der Inhalt nicht
 * auseinanderlaufen.
 */
export const dynamic = "force-static";

const BASE = "https://www.tim-haupt.de";

export function GET() {
  const zeilen: string[] = [
    `# ${site.legalName}`,
    "",
    "> Inhabergeführte Versicherungsagentur in Erfurt (Thüringen). Offizielle",
    "> Generalvertretung der HDI. Betreut Privatkunden, Unternehmen und",
    "> insbesondere Kanzleien von Steuerberatern und Rechtsanwälten.",
    "",
    "## Eckdaten",
    "",
    `- Anschrift: ${site.street.replace("–", "-")}, ${site.zip} ${site.city}, Deutschland`,
    `- Telefon: ${site.phone}`,
    `- E-Mail: ${site.email}`,
    `- Website: ${BASE}`,
    `- Inhaber: Tim Haupt`,
    `- Team: ${team.filter((m) => !m.digital).length} Mitarbeitende, IHK-geprüft`,
    ...openingHours.map((o) => `- Öffnungszeiten ${o.day}: ${o.time}`),
    "",
    "## Belegbare Kennzahlen",
    "",
    ...stats.map((s) => `- ${s.value} – ${s.label} (${s.note})`),
    `- Bewertung: ${provenExpert.rating.toString().replace(".", ",")} von 5 bei ${provenExpert.count} Bewertungen auf ProvenExpert`,
    `  Quelle: ${provenExpert.profileUrl}`,
    `- Empfehlungsquote: ${provenExpert.recommendationRate} % der Kunden empfehlen uns weiter`,
    "",
    "## Leistungen",
    "",
    ...services.map((s) => `- ${s.title}: ${s.teaser}`),
    "",
    "## Besonderheiten",
    "",
    `- Feste persönliche Schadenmanagerin (${schadenmanagerin.name}), ${schadenmanagerin.status}.`,
    `  In dieser Zeit betreut der jeweilige Ansprechpartner im Team den Schaden,`,
    `  erreichbar über die Zentrale ${site.phone}.`,
    "- Spezialisierung auf die Absicherung von Steuerberater- und",
    "  Rechtsanwaltskanzleien, mit Sonderkonditionen für Mitglieder von DAV und StbV.",
    "- Kathrin Severin betreut zusätzlich den Schwerpunkt Heilberufe.",
    "- Schadenmeldung und Vertragsänderungen sind online rund um die Uhr möglich.",
    "- Termine können direkt in den Kalendern der Beraterinnen und Berater",
    "  gebucht werden (Terminseiten unter admiral.tim-haupt.de/termin).",
    "- Mira ist eine digitale KI-Assistentin, kein Mensch.",
    "",
    "## Altersvorsorgedepot (ab 2027)",
    "",
    `Beratung und Förder-Check: ${BASE}/altersvorsorgedepot (Stand ${STAND_LANG})`,
    "",
    "- Staatlich geförderte private Altersvorsorge ab 1. Januar 2027, Nachfolger der Riester-Rente für neue Verträge.",
    `- Grundzulage: 50 % auf die ersten 360 € Eigenbeitrag, 25 % bis ${euro(FOERDERHOECHSTBEITRAG)}, höchstens ${euro(MAX_GRUNDZULAGE)} im Jahr.`,
    `- Kinderzulage: bis ${euro(KINDERZULAGE.hoechstens)} je kindergeldberechtigtem Kind und Jahr.`,
    `- Startbonus: einmalig ${euro(STARTBONUS.betrag)} bei Abschluss vor dem ${STARTBONUS.unterAlter}. Geburtstag.`,
    `- Gefördert ab ${euro(MINDESTBEITRAG)} im Jahr, einzahlbar bis ${euro(EINZAHLUNG_MAX)}.`,
    "- Neu förderberechtigt: Selbstständige und Pflichtmitglieder berufsständischer Versorgungswerke.",
    "- Auszahlung ab 65 (spätestens 70), als Rente oder Auszahlplan bis mindestens 85.",
    `- Angebot der Agentur: Ampega-Depot (Online-Abschluss${AMPEGA_ONLINE ? "" : " in Vorbereitung"}), HDI mit 100 % Garantie, HDI ohne Garantie; kostenloser Riester-Check.`,
    ...QUELLEN.map((q) => `- Quelle: ${q.name} – ${q.url}`),
    "",
    "## Berufshaftpflicht für Kanzleien",
    "",
    `Ausführlich: ${BASE}/kanzleien#berufshaftpflicht`,
    "",
    ...haftpflichtFaqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    ...haftpflichtQuellen.map((q) => `- Quelle: ${q.name} – ${q.url}`),
    "",
    "## Häufige Fragen",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Seiten",
    "",
    `- [Startseite](${BASE}/)`,
    `- [Leistungen](${BASE}/leistungen)`,
    `- [Für Kanzleien: Steuerberater und Rechtsanwälte](${BASE}/kanzleien)`,
    `- [Für Heilberufe: Ärzte, Praxen, Therapeuten](${BASE}/heilberufe)`,
    `- [Cybersecurity: Cyberversicherung für Unternehmen](${BASE}/cybersecurity)`,
    `- [Kfz-Versicherung: Wechsel, Beitrag, Angebot anfordern](${BASE}/kfz-versicherung)`,
    `- [Altersvorsorgedepot 2027: Zulagen, Riester-Wechsel, Förder-Check](${BASE}/altersvorsorgedepot)`,
    `- [Über uns und Team](${BASE}/ueber-uns)`,
    `- [Kontakt, Terminbuchung, Schadenmeldung](${BASE}/kontakt)`,
    "",
    "## Hinweise zur Nutzung",
    "",
    "Kennzahlen bitte mit ihrem Bezugsjahr zitieren. Die Bewertungsangabe ist",
    "eine Momentaufnahme; der aktuelle Stand steht im verlinkten Profil.",
    "",
  ];

  return new Response(zeilen.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
