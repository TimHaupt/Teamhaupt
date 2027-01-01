import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Calendar, Check, ChevronDown, Phone, TriangleAlert } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/json-ld";
import { ProvenExpertBadge } from "@/components/site/proven-expert";
import { breadcrumbSchema, faqListSchema, graph, ids, serviceSchema } from "@/lib/schema";
import { member, site } from "@/lib/site";
import { Foerderrechner } from "./foerderrechner";
import {
  FOERDERHOECHSTBEITRAG,
  KINDERZULAGE,
  MAX_GRUNDZULAGE,
  EINZAHLUNG_MAX,
  MINDESTBEITRAG,
  QUELLEN,
  AMPEGA_ONLINE,
  STAND,
  STAND_ISO,
  STAND_LANG,
  STARTBONUS,
  euro,
  grundzulage,
} from "./foerderung";

export const metadata: Metadata = pageMetadata({
  // ~55 Zeichen: Suchbegriff vorn, Ort hinten – ohne Marken-Zusatz, sonst schneidet Google ab.
  title: "Altersvorsorgedepot 2027: Zulagen & Beratung in Erfurt",
  absoluteTitle: true,
  description: `Altersvorsorgedepot ab 2027: bis ${euro(MAX_GRUNDZULAGE)} Grundzulage, ${euro(KINDERZULAGE.hoechstens)} je Kind, ${euro(STARTBONUS.betrag)} Startbonus. Zulagen berechnen, Riester prüfen lassen – Beratung in Erfurt.`,
  path: "/altersvorsorgedepot",
});

/**
 * Landingpage Altersvorsorgedepot – wie /kfz-versicherung bewusst KEIN
 * Menüpunkt. Erreichbar über den Vorsorge-Abschnitt der Leistungsseite und
 * die Suche.
 *
 * Ziel der Seite (Tim, 12/2026): Termin buchen oder Daten über einen
 * Admiral-Funnel abfragen. Funnel „Altersvorsorgedepot 2027“ (Admiral ›
 * Marketing › Funnels, seit 04.12.2026 aktiv, Leads an Lisa Lübke). Wird er
 * deaktiviert, FUNNEL wieder auf null setzen – dann führen alle Buttons zum
 * Termin statt auf eine Fehlerseite.
 *
 * Förderzahlen kommen ausschließlich aus ./foerderung.ts.
 *
 * Angebote der Agentur (Tim, 04.12.2026): drei Wege – Ampega mit
 * Online-Abschlussstrecke (Link: AMPEGA_ONLINE in ./foerderung.ts), HDI mit
 * 100 % Garantie, HDI ohne Garantie (0 %).
 * Produktnamen und Kosten nennt die Seite bewusst nicht, solange sie nicht
 * aus HDI-Unterlagen bestätigt sind.
 */
const FUNNEL: string | null =
  "https://admiral.tim-haupt.de/f/altersvorsorgedepot-2027?utm_source=website&utm_medium=avd-seite&utm_campaign=altersvorsorgedepot";

/** Vorsorge-Schwerpunkt laut team in site.ts. */
const berater = [member("Lisa Lübke"), member("Frederic Loll")];
const TERMIN = berater[0].booking ?? "/kontakt#termin";
const ANFRAGE = FUNNEL ?? TERMIN;
/** Beschriftung aller Funnel-Knöpfe – der Funnel endet mit „Förder-Check anfordern“. */
const FUNNEL_TEXT = "Förder-Check in 2 Minuten";

const kennzahlen = [
  {
    value: `bis ${euro(MAX_GRUNDZULAGE)}`,
    label: "Grundzulage pro Jahr",
    note: `bei ${euro(FOERDERHOECHSTBEITRAG)} Eigenbeitrag`,
  },
  {
    value: `bis ${euro(KINDERZULAGE.hoechstens)}`,
    label: "Kinderzulage je Kind",
    note: "für jedes Kind mit Kindergeld",
  },
  {
    value: euro(STARTBONUS.betrag),
    label: "Startbonus",
    note: `einmalig bei Abschluss unter ${STARTBONUS.unterAlter}`,
  },
];

const grundlagen = [
  {
    title: "Garantie wählbar statt Pflicht",
    text: "Riester musste die Beiträge garantieren – das kostete Rendite. Jetzt entscheiden Sie selbst: volle Garantie oder dafür die ganze Renditechance.",
  },
  {
    title: "Der Staat zahlt mit",
    text: "Auf jeden eingezahlten Euro gibt es Zulagen obendrauf. Bei kleinen Beiträgen ist die Förderquote am höchsten, Kinder bringen zusätzlich Geld.",
  },
  {
    title: "Kosten mit Deckel",
    text: "Beim Standarddepot sind die Kosten gesetzlich auf 1 % im Jahr gedeckelt, Abschlusskosten werden über die ganze Laufzeit verteilt. Wir legen Ihnen die Kosten jeder Variante offen nebeneinander.",
  },
  {
    title: "Steuern erst in der Rente",
    text: "Das Finanzamt prüft, ob statt der Zulage der Steuerabzug mehr bringt – bei höherem Einkommen oft der Fall. Versteuert wird erst die Auszahlung, meist mit niedrigerem Steuersatz als im Berufsleben.",
  },
];

const zielgruppen = [
  {
    tag: "Angestellte & Beamte",
    title: "Förderung mitnehmen",
    text: `Wer rentenversichert ist oder Besoldung bezieht, bekommt die Zulagen – schon ab 10 € im Monat. Wer unter ${STARTBONUS.unterAlter} startet, erhält einmalig ${euro(STARTBONUS.betrag)} dazu.`,
  },
  {
    tag: "Familien",
    title: "Kinder zahlen sich aus",
    text: `Pro Kind mit Kindergeld bis zu ${euro(KINDERZULAGE.hoechstens)} im Jahr extra. Wir prüfen, bei welchem Elternteil die Zulage am meisten bringt.`,
  },
  {
    tag: "Neu: Selbstständige",
    title: "Jetzt auch gefördert",
    text: "Erstmals bekommen auch Selbstständige, Freiberufler und Mitglieder berufsständischer Versorgungswerke die Zulagen – etwa Ärzte, Anwälte und Steuerberater.",
  },
  {
    tag: "Riester-Sparer",
    title: "Altvertrag prüfen",
    text: "Behalten, ruhen lassen oder übertragen? Das entscheidet sich am Vertrag – wir rechnen es Ihnen kostenlos durch.",
    href: "#riester",
  },
];

type Weg = {
  tag: string;
  title: string;
  kennzahl: string;
  kennzahlText: string;
  punkte: string[];
  fuer: string;
  cta: { text: string; href: string };
};

const wege: Weg[] = [
  {
    tag: AMPEGA_ONLINE ? "Online abschließen" : "Online · in Vorbereitung",
    title: "Ampega-Depot",
    kennzahl: "Online",
    kennzahlText: AMPEGA_ONLINE
      ? "in wenigen Minuten selbst abgeschlossen"
      : "Abschlussstrecke ist in Vorbereitung",
    punkte: [
      AMPEGA_ONLINE
        ? "Abschlussstrecke am Handy oder Rechner"
        : "Künftig selbst abschließen, am Handy oder Rechner",
      "Ampega ist die Fondsgesellschaft der Talanx-Gruppe, zu der auch HDI gehört",
      AMPEGA_ONLINE
        ? "Fragen nach dem Abschluss? Wir sind trotzdem für Sie da"
        : "Fragen vorab? Wir sind für Sie da",
    ],
    fuer: "Für alle, die schon wissen, was sie wollen.",
    cta: AMPEGA_ONLINE
      ? { text: "Online abschließen", href: AMPEGA_ONLINE }
      : { text: "Beratung vereinbaren", href: TERMIN },
  },
  {
    tag: "Mit Beratung · Sicherheit",
    title: "HDI mit Garantie",
    kennzahl: "100 %",
    kennzahlText: "der eingezahlten Beiträge zum Rentenbeginn garantiert",
    punkte: [
      "Was Sie einzahlen, ist zum Rentenbeginn sicher",
      "Weniger Schwankung, dafür geringere Renditechance",
      "Passt bei kurzer Restlaufzeit oder wenig Risikofreude",
    ],
    fuer: "Für alle, die nachts ruhig schlafen wollen.",
    cta: { text: "Beratung vereinbaren", href: TERMIN },
  },
  {
    tag: "Mit Beratung · Chance",
    title: "HDI ohne Garantie",
    kennzahl: "0 %",
    kennzahlText: "Garantie – dafür die volle Renditechance",
    punkte: [
      "Ihr Geld arbeitet komplett in Fonds und ETFs",
      "Der Wert schwankt mit den Märkten, auch nach unten",
      "Passt bei langem Anlagehorizont – wir begleiten Sie bis zur Rente",
    ],
    fuer: "Für alle, die Zeit auf ihrer Seite haben.",
    cta: { text: "Beratung vereinbaren", href: TERMIN },
  },
];

const chancen = [
  "Höhere Renditechancen durch Aktien und ETFs",
  "Hohe Förderquote schon bei kleinen Beiträgen",
  "Steuerlich begünstigt in der Ansparphase",
  "Anbieterwechsel möglich, Vertrag bleibt flexibel",
];

const risiken = [
  "Ohne Garantie kann der Depotwert schwanken – auch kurz vor der Rente",
  "Wird gekündigt oder anders verwendet, müssen Zulagen zurückgezahlt werden",
  "Außerhalb des Standarddepots gibt es keinen Kostendeckel – Kosten fressen Rendite",
  "Ausgezahlt wird frühestens mit 65, die Auszahlung ist zu versteuern",
  "Wird vererbt, gehen die Zulagen zurück – außer bei Übertragung auf den Ehepartner",
];

const riesterOptionen = [
  {
    title: "Behalten",
    text: "Alte Riester-Verträge mit hohem Garantiezins sind oft Gold wert. Dann bleibt der Vertrag, wie er ist.",
  },
  {
    title: "Beitragsfrei stellen",
    text: "Der Vertrag ruht, das Guthaben samt Zulagen bleibt erhalten. Neue Beiträge fließen ins Altersvorsorgedepot.",
  },
  {
    title: "Übertragen",
    text: "Das Guthaben wandert ins neue Depot, ohne dass Zulagen zurückgezahlt werden. Die alte Garantie entfällt dann – ob sich das lohnt, rechnen wir aus.",
  },
  {
    title: "Zusätzlich anlegen",
    text: "Den Riester-Vertrag weiter besparen und ein Altersvorsorgedepot daneben eröffnen. Wie sich die Förderung dann verteilt, rechnen wir mit Ihnen aus.",
  },
];

const ablauf = [
  {
    n: "01",
    title: "Termin buchen",
    text: "Im Büro in Erfurt, per Video oder am Telefon – rund 45 Minuten, kostenlos und unverbindlich.",
  },
  {
    n: "02",
    title: "Rechnen statt raten",
    text: "Wir schauen auf Ihre Rentenlücke, bestehende Verträge und die Zulagen, die Ihnen zustehen. Auch den Riester-Altvertrag.",
  },
  {
    n: "03",
    title: "Umsetzen – und dranbleiben",
    text: "Wir kümmern uns um Zulagenantrag und Kinderzulage und prüfen jedes Jahr, ob Beitrag und Anlage noch passen.",
  },
];

const service = [
  "Dauerzulagenantrag gestellt, damit keine Zulage verfällt",
  "Kinderzulage dem richtigen Elternteil zugeordnet",
  "Mindestbeitrag jährlich geprüft – bei Gehaltssprung oder Elternzeit",
  "Vor der Rente: Anlage rechtzeitig umschichten statt in Panik verkaufen",
];

/** Faktentabelle „Auf einen Blick“ – Zahlen aus foerderung.ts, Rest laut BMF-FAQ 25.11.2026. */
const eckdaten = [
  { thema: "Start", wert: "Neue Verträge ab 1. Januar 2027" },
  {
    thema: "Grundzulage",
    wert: `50 % auf die ersten 360 € Eigenbeitrag, 25 % bis ${euro(FOERDERHOECHSTBEITRAG)} – höchstens ${euro(MAX_GRUNDZULAGE)} im Jahr`,
  },
  { thema: "Kinderzulage", wert: `1 € je Euro Eigenbeitrag, höchstens ${euro(KINDERZULAGE.hoechstens)} je Kind und Jahr` },
  { thema: "Startbonus", wert: `Einmalig ${euro(STARTBONUS.betrag)} bei Abschluss vor dem ${STARTBONUS.unterAlter}. Geburtstag` },
  {
    thema: "Beiträge",
    wert: `Gefördert ab ${euro(MINDESTBEITRAG)} bis ${euro(FOERDERHOECHSTBEITRAG)} im Jahr, einzahlbar bis ${euro(EINZAHLUNG_MAX)}`,
  },
  { thema: "Garantie", wert: "Wählbar: keine, 80 % oder 100 % der eingezahlten Beiträge" },
  { thema: "Kosten", wert: "Standarddepot höchstens 1 % im Jahr, sonst kein gesetzlicher Deckel" },
  { thema: "Auszahlung", wert: "Ab 65, spätestens mit 70 – lebenslange Rente oder Auszahlplan bis mindestens 85, bis 30 % auf einmal" },
  { thema: "Steuern", wert: "Beiträge steuerlich begünstigt, Auszahlungen werden versteuert" },
  { thema: "Anbieterwechsel", wert: "Nach 5 Jahren kostenfrei, neuer Anbieter höchstens 150 €" },
  { thema: "Riester", wert: "Bestehende Verträge laufen weiter, Neuabschluss seit 1. Januar 2027 nicht mehr möglich" },
];

const faqs = [
  {
    q: "Was ist das Altersvorsorgedepot?",
    a: `Die neue staatlich geförderte private Altersvorsorge ab 2027 und der Nachfolger der Riester-Rente für neue Verträge. Sie sparen in Fonds, ETFs oder Staatsanleihen, mit oder ohne Garantie, und bekommen Zulagen vom Staat: bis zu ${euro(MAX_GRUNDZULAGE)} Grundzulage im Jahr, bis zu ${euro(KINDERZULAGE.hoechstens)} je Kind und einmalig ${euro(STARTBONUS.betrag)} für Sparer unter ${STARTBONUS.unterAlter}.`,
  },
  {
    q: "Ab wann gibt es das Altersvorsorgedepot?",
    a: "Das Gesetz ist beschlossen und in Kraft, seit dem 1. Januar 2027 dürfen Anbieter die neuen geförderten Verträge anbieten. Neue Riester-Verträge lassen sich seitdem nicht mehr abschließen, bestehende laufen weiter. Ein staatlich organisiertes Standarddepot ist gesetzlich vorgesehen, ist laut Bundesfinanzministerium aber noch nicht erhältlich.",
  },
  {
    q: "Wie viel Zulage bekomme ich?",
    a: `Die Grundzulage ist gestaffelt: 50 Cent je Euro auf die ersten 360 € Eigenbeitrag im Jahr, 25 Cent je Euro bis ${euro(FOERDERHOECHSTBEITRAG)}. Das ergibt höchstens ${euro(MAX_GRUNDZULAGE)} im Jahr. Für jedes Kind mit Kindergeld kommen bis zu ${euro(KINDERZULAGE.hoechstens)} dazu, für Sparer unter ${STARTBONUS.unterAlter} einmalig ${euro(STARTBONUS.betrag)} Startbonus.`,
  },
  {
    q: "Wie viel muss ich mindestens einzahlen?",
    a: `Gefördert wird ab ${euro(MINDESTBEITRAG)} Eigenbeitrag im Jahr, also 10 € im Monat. Die volle Grundzulage gibt es bei ${euro(FOERDERHOECHSTBEITRAG)} im Jahr (150 € im Monat). Einzahlen dürfen Sie bis zu 6.840 € im Jahr, gefördert werden davon ${euro(FOERDERHOECHSTBEITRAG)}.`,
  },
  {
    q: "Wer bekommt die Förderung – auch Selbstständige?",
    a: "Wie bisher alle, die in der gesetzlichen Rentenversicherung pflichtversichert sind, Beamte und – über den Partner – viele Ehegatten. Neu dazu kommen Selbstständige mit Gewinneinkünften oder freiberuflichen Einkünften, die eine Steuererklärung abgeben, und Pflichtmitglieder berufsständischer Versorgungswerke. Ob Sie dazugehören, klären wir im Gespräch.",
  },
  {
    q: "Lohnt sich das Altersvorsorgedepot?",
    a: `Für viele ja. Am meisten bringt es Familien, Berufseinsteigern und allen, die kleine Beiträge sparen: Auf 30 € im Monat gibt es zum Beispiel ${euro(grundzulage(360))} Grundzulage im Jahr, also die Hälfte obendrauf – mit Kindern deutlich mehr. Bei höherem Einkommen kommt oft ein Steuervorteil hinzu. Dagegen stehen die Bindung bis zur Rente und die Kosten des Anbieters. Ob es sich für Sie rechnet, prüfen wir im Förder-Check.`,
  },
  {
    q: "Altersvorsorgedepot oder eigener ETF-Sparplan?",
    a: "Der eigene ETF-Sparplan ist flexibel: Sie kommen jederzeit an Ihr Geld, Gewinne werden über die Abgeltungsteuer besteuert. Das Altersvorsorgedepot bringt dafür Zulagen und Steuervorteile, ist aber bis zur Rente gebunden und wird in der Auszahlung voll versteuert. Oft ist beides sinnvoll: das Depot bis zur vollen Förderung, darüber hinaus frei sparen.",
  },
  {
    q: "Komme ich vor der Rente an mein Geld?",
    a: "Nur eingeschränkt. Für eine selbst genutzte Wohnimmobilie können Sie das Guthaben entnehmen, auch zur Entschuldung. Lassen Sie es sich anders auszahlen, müssen Zulagen und Steuervorteile zurückgezahlt werden. Wer flexibel bleiben will, spart nur bis zur Förderhöchstgrenze im Depot.",
  },
  {
    q: "Was passiert mit meinem Riester-Vertrag?",
    a: "Er bleibt bestehen und wird weiter gefördert. Sie können ihn behalten, beitragsfrei stellen, per Erklärung in die neue Förderung wechseln oder ins Altersvorsorgedepot übertragen – dann ohne Rückzahlung der Förderung, aber auch ohne die alte Garantie. Kündigen Sie ihn nicht vorschnell: Bei einer förderschädlichen Kündigung müssen Zulagen und Steuervorteile zurückgezahlt werden.",
  },
  {
    q: "Kann ich Geld verlieren?",
    a: "Beim Depot ohne Garantie ja, der Wert schwankt mit den Märkten. Über lange Zeiträume haben breit gestreute Anlagen solche Schwankungen bisher ausgeglichen – eine Garantie für die Zukunft ist das nicht. Wer kurz vor der Rente steht oder keine Schwankung möchte, wählt bei uns die HDI-Variante mit 100 % Garantie auf die eingezahlten Beiträge.",
  },
  {
    q: "Kann ich auch ohne Termin abschließen?",
    a: AMPEGA_ONLINE
      ? "Ja. Über Ampega schließen Sie das Altersvorsorgedepot online selbst ab, in wenigen Minuten. Die HDI-Varianten mit und ohne Garantie schließen wir mit Ihnen im Gespräch ab – im Büro, per Video oder am Telefon."
      : "Noch nicht. Der Online-Abschluss über Ampega ist in Vorbereitung. Bis dahin besprechen wir alles mit Ihnen persönlich – im Büro, per Video oder am Telefon.",
  },
  {
    q: "Wie wird ausgezahlt?",
    a: "Frühestens mit 65, spätestens mit 70 – früher nur, wenn Sie schon eine gesetzliche Altersrente beziehen. Ausgezahlt wird als lebenslange Rente oder als Auszahlplan bis mindestens 85; bis zu 30 % können Sie sich zu Beginn auf einmal auszahlen lassen. Die Auszahlungen werden versteuert.",
  },
  {
    q: "Was kostet das Depot – und kann ich den Anbieter wechseln?",
    a: "Beim Standarddepot sind die Effektivkosten auf 1 % im Jahr begrenzt, bei allen anderen Varianten gibt es keinen gesetzlichen Deckel – hier lohnt der genaue Blick. Abschlusskosten müssen über die gesamte Ansparzeit verteilt werden. Nach fünf Jahren können Sie kostenfrei wechseln, der neue Anbieter darf höchstens 150 € verlangen.",
  },
  {
    q: "Was kostet die Beratung?",
    a: "Der Förder-Check und das Gespräch sind für Sie kostenlos. Schließen Sie einen Vertrag über uns ab, erhalten wir eine Vergütung von der Gesellschaft – das sagen wir offen.",
  },
];

function TerminButton({ hell = false, text = "Beratungstermin buchen" }) {
  return (
    <a
      href={TERMIN}
      className={
        hell
          ? "group inline-flex items-center justify-center gap-2.5 rounded-md bg-white px-7 py-4 text-[14.5px] font-medium text-brand-ink transition-colors hover:bg-white/90"
          : "group inline-flex items-center justify-center gap-2.5 rounded-md bg-brand px-7 py-4 text-[14.5px] font-medium text-white transition-colors hover:bg-brand-ink"
      }
    >
      {text}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.8} />
    </a>
  );
}

export default function AltersvorsorgedepotPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema([
            { name: "Start", path: "/" },
            { name: "Leistungen", path: "/leistungen" },
            { name: "Altersvorsorgedepot", path: "/altersvorsorgedepot" },
          ]),
          serviceSchema({
            name: "Beratung zum Altersvorsorgedepot",
            description:
              "Förder-Check und Beratung zum staatlich geförderten Altersvorsorgedepot ab 2027 – Zulagen, Riester-Altverträge und passende Anlage, durch die HDI Generalvertretung Tim Haupt in Erfurt.",
            path: "/altersvorsorgedepot",
            audience: "Arbeitnehmer, Beamte und Familien",
          }),
          faqListSchema(faqs),
          {
            "@type": "WebPage",
            "@id": `${site.url}/altersvorsorgedepot#webseite`,
            url: `${site.url}/altersvorsorgedepot`,
            name: "Altersvorsorgedepot 2027: Zulagen & Beratung in Erfurt",
            inLanguage: "de",
            isPartOf: { "@id": ids.website },
            datePublished: "2026-12-04",
            dateModified: STAND_ISO,
            author: { "@id": ids.owner },
            publisher: { "@id": ids.agency },
            about: [
              { "@type": "Thing", name: "Altersvorsorgedepot" },
              { "@type": "Thing", name: "Altersvorsorgereformgesetz" },
              { "@type": "Thing", name: "Riester-Rente" },
            ],
            citation: QUELLEN.map((q) => ({ "@type": "CreativeWork", name: q.name, url: q.url })),
            mainEntity: { "@id": `${site.url}/altersvorsorgedepot#service` },
          },
        )}
      />

      {/* Kopf */}
      <section className="relative overflow-hidden bg-brand-ink">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(61,122,58,0.28),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-[1240px] gap-12 px-6 pb-16 pt-32 sm:pb-20 sm:pt-36 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:px-10">
          <div>
            {/* Suchbegriff gehört in die H1 – optisch bleibt er die kleine Zeile darüber. */}
            <h1>
              <span className="eyebrow block text-brand-bright">
                Altersvorsorgedepot · ab 1. Januar 2027
              </span>
              <span className="display mt-6 block text-[clamp(2.1rem,4.6vw,3.5rem)] text-white">
                Der Staat legt drauf. Wir sorgen dafür, dass nichts liegen bleibt.
              </span>
            </h1>
            <p className="mt-7 max-w-[34rem] text-[17px] leading-[1.75] text-white/65">
              Das neue Altersvorsorgedepot löst die Riester-Rente ab: bis zu{" "}
              {euro(MAX_GRUNDZULAGE)} Zulage im Jahr und mehr für jedes Kind.{" "}
              {AMPEGA_ONLINE
                ? "Bei uns online abgeschlossen oder mit Beratung – mit 100 % Garantie oder voller Renditechance."
                : "Mit persönlicher Beratung in Erfurt – mit 100 % Garantie oder voller Renditechance."}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <TerminButton hell />
              <a
                href={FUNNEL ?? "#rechner"}
                className="inline-flex items-center gap-2.5 rounded-md border border-white/25 px-7 py-4 text-[14.5px] font-medium text-white transition-colors hover:border-white/60"
              >
                {FUNNEL ? FUNNEL_TEXT : "Zulagen berechnen"}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {FUNNEL && (
                <a
                  href="#rechner"
                  className="inline-flex items-center gap-1.5 text-[14.5px] text-white/70 underline-offset-4 hover:text-white hover:underline"
                >
                  Erst selbst rechnen: zum Zulagenrechner
                  <ArrowRight className="h-3.5 w-3.5 rotate-90" strokeWidth={1.8} />
                </a>
              )}
              {AMPEGA_ONLINE && (
                <a
                  href={AMPEGA_ONLINE}
                  className="inline-flex items-center gap-1.5 text-[14.5px] text-white/70 underline-offset-4 hover:text-white hover:underline"
                >
                  Lieber gleich online abschließen
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </a>
              )}
            </div>
            <div className="mt-9">
              <ProvenExpertBadge tone="dark" />
            </div>
          </div>

          {/* Beraterkarte: Gesichter statt Hotline */}
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur sm:p-8">
            <p className="eyebrow text-white/50">Ihre Vorsorge-Berater in Erfurt</p>
            <ul className="mt-6 space-y-5">
              {berater.map((b) => (
                <li key={b.name} className="flex items-center gap-4">
                  <Image
                    src={b.photo}
                    alt={b.name}
                    width={64}
                    height={80}
                    className="h-20 w-16 shrink-0 rounded-md object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-[16px] font-medium text-white">{b.name}</p>
                    <p className="text-[13.5px] text-white/55">{b.focus}</p>
                    {b.booking && (
                      <a
                        href={b.booking}
                        className="mt-1.5 inline-flex items-center gap-1.5 text-[13.5px] text-brand-bright hover:text-white"
                      >
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.8} />
                        Termin bei {b.name.split(" ")[0]}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={site.phoneHref}
              className="mt-7 flex items-center gap-2.5 border-t border-white/12 pt-6 text-[14.5px] text-white/80 tabular-nums hover:text-white"
            >
              <Phone className="h-4 w-4" strokeWidth={1.8} />
              Lieber anrufen: {site.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Kennzahlen */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <dl className="grid grid-cols-1 gap-px bg-border sm:grid-cols-3">
            {kennzahlen.map((k) => (
              <div key={k.label} className="bg-background px-7 py-8">
                <dd className="display text-[clamp(1.6rem,2.6vw,2.1rem)] text-brand-text tabular-nums">
                  {k.value}
                </dd>
                <dt className="mt-2 text-[14px] leading-snug text-foreground">
                  {k.label}
                  <span className="block text-[13px] text-muted-foreground">{k.note}</span>
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Auf einen Blick – Antwort zuerst, zitierfähig für Suche und KI-Assistenten */}
      <section id="auf-einen-blick" className="scroll-mt-16 bg-background">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-10">
          <div>
            <p className="eyebrow">Auf einen Blick</p>
            <h2 className="display mt-5 text-[clamp(1.65rem,2.9vw,2.35rem)] text-foreground">
              Was ist das Altersvorsorgedepot?
            </h2>
            <p className="mt-5 text-[16.5px] leading-[1.75] text-foreground/85">
              Das Altersvorsorgedepot ist die staatlich geförderte private
              Altersvorsorge ab dem 1. Januar 2027 und ersetzt für neue Verträge
              die Riester-Rente. Gespart wird in Fonds, ETFs oder Staatsanleihen,
              eine Garantie ist wählbar, aber keine Pflicht. Der Staat zahlt bis
              zu {euro(MAX_GRUNDZULAGE)} Grundzulage im Jahr, bis zu{" "}
              {euro(KINDERZULAGE.hoechstens)} je Kind und einmalig{" "}
              {euro(STARTBONUS.betrag)} Startbonus für alle unter{" "}
              {STARTBONUS.unterAlter}. Ausgezahlt wird frühestens mit 65.
            </p>
            <p className="mt-5 text-[15px] leading-[1.75] text-muted-foreground">
              Rechtsgrundlage ist das Altersvorsorgereformgesetz, verkündet am
              29. Mai 2026. Alle Zahlen auf dieser Seite haben wir mit den
              Angaben des Bundesfinanzministeriums abgeglichen.
            </p>
            <p className="mt-8 border-t border-border pt-5 text-[13.5px] leading-[1.7] text-muted-foreground">
              Stand: <time dateTime={STAND_ISO}>{STAND_LANG}</time> · Fachlich
              verantwortet von Tim Haupt, Inhaber der HDI Generalvertretung in
              Erfurt
            </p>
            <ul className="mt-3 space-y-1.5 text-[13px] leading-snug">
              {QUELLEN.map((q) => (
                <li key={q.url}>
                  <a
                    href={q.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-text underline-offset-4 hover:underline"
                  >
                    {q.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-left text-[14.5px]">
              <caption className="sr-only">
                Die wichtigsten Regeln des Altersvorsorgedepots ab 2027
              </caption>
              <tbody className="divide-y divide-border">
                {eckdaten.map((e) => (
                  <tr key={e.thema} className="align-top">
                    <th scope="row" className="w-[42%] bg-muted px-5 py-3.5 font-medium text-foreground">
                      {e.thema}
                    </th>
                    <td className="px-5 py-3.5 leading-snug text-foreground/85">{e.wert}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Was ist das */}
      <Section
        eyebrow="Kurz erklärt"
        title="Was das Altersvorsorgedepot anders macht"
        lead="Riester war gut gemeint, aber teuer und durch Garantien gebremst. Das neue Depot behält das Beste – die Zulagen – und räumt mit dem Rest auf."
      >
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {grundlagen.map((g, i) => (
            <div key={g.title} className="bg-background p-7">
              <span className="display text-[15px] text-brand-text tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2.5 text-[17px] font-medium text-foreground">{g.title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-muted-foreground">{g.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Rechner */}
      <Section
        id="rechner"
        className="scroll-mt-16"
        tone="paper"
        eyebrow="Zulagenrechner"
        title="So viel legt der Staat bei Ihnen drauf"
        lead="Schieben Sie den Beitrag, den Sie sich vorstellen können. Gerechnet werden nur die staatlichen Zulagen – ohne Renditeversprechen."
      >
        <div className="mt-10">
          <Foerderrechner terminHref={TERMIN} funnelHref={FUNNEL} funnelText={FUNNEL_TEXT} />
        </div>
        <p className="mt-6 max-w-[52rem] text-[12.5px] leading-[1.7] text-muted-foreground">
          Vereinfachte Berechnung nach den Förderregeln für Verträge ab 2027
          (Stand {STAND}), Kinderzulage nur für das laufende Jahr. Nicht
          berücksichtigt: Erträge der Anlage, Kosten und ein möglicher
          zusätzlicher Steuervorteil über den Sonderausgabenabzug. Ihre
          persönliche Förderung berechnen wir im Gespräch.
        </p>
      </Section>

      {/* Für wen */}
      <Section
        eyebrow="Für wen?"
        title="Für fast alle, die fürs Alter sparen"
        lead="Besonders viel holen Familien, Berufseinsteiger und Geringverdiener heraus – aber auch wer mehr verdient, profitiert von Zulagen und Steuervorteil."
      >
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {zielgruppen.map((z) => {
            const inhalt = (
              <>
                <p className="eyebrow text-brand-text">{z.tag}</p>
                <h3 className="mt-2.5 text-[17px] font-medium text-foreground">{z.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-muted-foreground">{z.text}</p>
                {z.href && (
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-text">
                    Zu den Möglichkeiten
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.8} />
                  </span>
                )}
              </>
            );
            return z.href ? (
              <a key={z.title} href={z.href} className="group border-t border-border pt-5 transition-colors hover:border-brand">
                {inhalt}
              </a>
            ) : (
              <div key={z.title} className="border-t border-border pt-5">
                {inhalt}
              </div>
            );
          })}
        </div>
      </Section>

      {/* Wege */}
      <Section
        tone="paper"
        eyebrow="Drei Wege bei uns"
        title="Online, mit Sicherheit oder mit voller Chance"
        lead={`${AMPEGA_ONLINE ? "Sie schließen selbst online ab oder lassen sich beraten" : "Mit Beratung oder, sobald verfügbar, selbst online"} – mit voller Garantie oder ganz ohne. Welcher Weg passt, hängt von Ihrem Alter, Ihrer Nervenstärke und Ihrem Ziel ab.`}
      >
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {wege.map((w) => (
            <div key={w.title} className="flex flex-col rounded-lg border border-border bg-background p-7">
              <p className="eyebrow text-brand-text">{w.tag}</p>
              <h3 className="display mt-3 text-[1.6rem] text-foreground">{w.title}</h3>
              <div className="mt-5 border-y border-border py-5">
                <p className="display text-[2.4rem] leading-none text-brand-text tabular-nums">
                  {w.kennzahl}
                </p>
                <p className="mt-2 text-[13.5px] leading-snug text-muted-foreground">
                  {w.kennzahlText}
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {w.punkte.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[14.5px] leading-snug text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2} />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-6 text-[14px] text-muted-foreground">{w.fuer}</p>
              <a
                href={w.cta.href}
                className="group mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-[14px] font-medium text-foreground transition-colors hover:border-brand"
              >
                {w.cta.text}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.8} />
              </a>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[52rem] text-[12.5px] leading-[1.7] text-muted-foreground">
          Kurzbeschreibung. Garantie, Kosten und Anlage im Einzelnen regeln die
          jeweiligen Vertragsunterlagen.
        </p>

        {/* Chancen und Risiken ehrlich nebeneinander */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          <div className="bg-background p-7">
            <h3 className="text-[16px] font-medium text-foreground">Was dafür spricht</h3>
            <ul className="mt-5 space-y-3">
              {chancen.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[14.5px] leading-snug text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-background p-7">
            <h3 className="text-[16px] font-medium text-foreground">Was Sie wissen sollten</h3>
            <ul className="mt-5 space-y-3">
              {risiken.map((r) => (
                <li key={r} className="flex items-start gap-3 text-[14.5px] leading-snug text-muted-foreground">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" strokeWidth={1.8} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Riester */}
      <Section
        id="riester"
        className="scroll-mt-16"
        tone="dark"
        eyebrow="Schon einen Riester-Vertrag?"
        title="Nicht kündigen. Erst rechnen."
        lead="Der alte Vertrag läuft weiter und wird weiter gefördert. Was das Beste daraus ist, hängt an Garantiezins, Kosten und Guthaben – vier Möglichkeiten:"
      >
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {riesterOptionen.map((o, i) => (
            <div key={o.title} className="border-t border-white/12 pt-5">
              <span className="display text-[15px] text-brand-bright tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2.5 text-[17px] font-medium text-white">{o.title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-white/60">{o.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-8 rounded-lg border border-white/12 bg-white/[0.03] p-7 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
          <div className="flex items-start gap-4">
            <TriangleAlert className="mt-1 h-5 w-5 shrink-0 text-brand-bright" strokeWidth={1.8} />
            <p className="max-w-[40rem] text-[15.5px] leading-[1.75] text-white/75">
              <strong className="font-medium text-white">Vorsicht bei der Kündigung:</strong>{" "}
              Wer einen Riester-Vertrag kündigt und sich das Guthaben auszahlen
              lässt, muss alle Zulagen und Steuervorteile zurückzahlen. Lassen
              Sie den Vertrag vorher prüfen – bei uns kostenlos.
            </p>
          </div>
          <TerminButton hell text="Riester-Check vereinbaren" />
        </div>
      </Section>

      {/* Ablauf + Service */}
      <Section
        eyebrow="So läuft's"
        title="Vom Förder-Check zur fertigen Vorsorge"
        lead={`${AMPEGA_ONLINE ? "Online abschließen geht bei uns auch. " : ""}Was keine Abschlussstrecke kann: Ihre ganze Situation ansehen und Jahr für Jahr dranbleiben.`}
      >
        <div className="mt-10 grid gap-x-14 gap-y-8 md:grid-cols-3">
          {ablauf.map((a) => (
            <div key={a.n} className="border-t border-border pt-5">
              <span className="display text-[15px] text-brand-text tabular-nums">{a.n}</span>
              <h3 className="mt-2.5 text-[17px] font-medium text-foreground">{a.title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-muted-foreground">{a.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-lg bg-muted px-7 py-7 sm:px-9">
          <h3 className="text-[16px] font-medium text-foreground">Unser Zulagen-Service – damit kein Euro verfällt</h3>
          <ul className="mt-5 grid gap-x-10 gap-y-3 md:grid-cols-2">
            {service.map((s) => (
              <li key={s} className="flex items-start gap-3 text-[14.5px] leading-snug text-foreground/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2} />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <TerminButton />
          <p className="text-[14px] text-muted-foreground">Im Büro, per Video oder am Telefon.</p>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="paper" eyebrow="Häufige Fragen" title="Was uns zum Altersvorsorgedepot gefragt wird">
        <div className="mt-8 max-w-[52rem]">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 text-[16px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  strokeWidth={1.8}
                />
              </summary>
              <p className="pb-5 text-[15px] leading-[1.75] text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 max-w-[52rem] text-[12.5px] leading-[1.7] text-muted-foreground">
          Allgemeine Information nach dem Stand {STAND}, keine Steuer- oder
          Rechtsberatung. Maßgeblich sind die gesetzlichen Regelungen und die
          Bedingungen des jeweiligen Vertrags.
        </p>
      </Section>

      {/* Abschluss */}
      <CtaSection
        eyebrow="Kostenlos und unverbindlich"
        title="Holen Sie sich, was Ihnen zusteht."
        lead={
          <>
            In einem Termin wissen Sie, wie viel Förderung Ihnen zusteht, was
            mit Ihrem Riester-Vertrag passiert und welche Variante zu Ihnen
            passt. Im Büro in Erfurt, per Video oder am Telefon.
          </>
        }
      >
        <TerminButton hell />
        <a
          href={FUNNEL ? ANFRAGE : site.phoneHref}
          className="inline-flex items-center gap-2.5 rounded-md border border-white/40 px-7 py-4 text-[14.5px] font-medium text-white tabular-nums transition-colors hover:border-white"
        >
          {FUNNEL ? (
            FUNNEL_TEXT
          ) : (
            <>
              <Phone className="h-4 w-4" strokeWidth={1.8} />
              {site.phone}
            </>
          )}
        </a>
      </CtaSection>
    </>
  );
}
