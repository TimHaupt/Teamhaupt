/**
 * Förderregeln des Altersvorsorgedepots – eine Quelle für Rechner, Kacheln und
 * FAQ. Ändert der Gesetzgeber eine Zahl, nur hier nachziehen.
 *
 * Rechtsgrundlage: Altersvorsorgereformgesetz (BGBl. 2026 I Nr. 156,
 * verkündet 29.05.2026), Förderung gilt ab 01.01.2027. Zahlen abgeglichen mit
 * der BMF-FAQ "Reform der privaten Altersvorsorge", Stand 25.11.2026:
 * https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html
 *
 * Offen (Stand 01/2027): Kosten- und Informationsverordnung nur als Entwurf,
 * öffentliches Standarddepot noch nicht gestartet. Danach FAQ in page.tsx
 * prüfen.
 */

export const STAND = "Januar 2027";
/** Letzte fachliche Prüfung der Seite – für Byline und strukturierte Daten. */
export const STAND_ISO = "2027-01-01";
export const STAND_LANG = "1. Januar 2027";

/**
 * Online-Abschlussstrecke von Ampega. Solange null, kündigen Seite und
 * llms.txt den Online-Abschluss nur als „in Vorbereitung“ an und der Button
 * führt zum Termin. Link hier eintragen – alle Texte stellen sich um.
 */
export const AMPEGA_ONLINE: string | null = null;

/** Belege, auf der Seite verlinkt und in den strukturierten Daten als citation. */
export const QUELLEN = [
  {
    name: "Bundesfinanzministerium: FAQ zur Reform der privaten Altersvorsorge (Stand 25.11.2026)",
    url: "https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html",
  },
  {
    name: "Altersvorsorgereformgesetz, BGBl. 2026 I Nr. 156 vom 29.05.2026",
    url: "https://www.recht.bund.de/bgbl/1/2026/156/VO.html",
  },
] as const;

/** Höchstbetrag, der insgesamt eingezahlt werden darf (gefördert: FOERDERHOECHSTBEITRAG). */
export const EINZAHLUNG_MAX = 6840;

/** Förderfähiger Eigenbeitrag pro Jahr. */
export const MINDESTBEITRAG = 120;
export const FOERDERHOECHSTBEITRAG = 1800;

/**
 * Grundzulage in Stufen: Für jeden Euro Eigenbeitrag innerhalb einer Stufe
 * gibt es `satz` Euro Zulage.
 */
export const GRUNDZULAGE_STUFEN = [
  { bis: 360, satz: 0.5 },
  { bis: 1800, satz: 0.25 },
] as const;

/**
 * Kinderzulage je kindergeldberechtigtem Kind: 1 € je Euro Eigenbeitrag,
 * höchstens 300 € pro Kind und Jahr (BMF-FAQ).
 */
export const KINDERZULAGE = { satz: 1, hoechstens: 300 } as const;

/** Einmaliger Bonus für Sparer, die bei Vertragsbeginn jünger als 25 sind. */
export const STARTBONUS = { betrag: 200, unterAlter: 25 } as const;

/** Grundzulage für einen Jahresbeitrag (ohne Kinderzulage und Bonus). */
export function grundzulage(jahresbeitrag: number): number {
  if (jahresbeitrag < MINDESTBEITRAG) return 0;
  let rest = Math.min(jahresbeitrag, FOERDERHOECHSTBEITRAG);
  let unten = 0;
  let zulage = 0;
  for (const s of GRUNDZULAGE_STUFEN) {
    const anteil = Math.max(0, Math.min(rest, s.bis - unten));
    zulage += anteil * s.satz;
    rest -= anteil;
    unten = s.bis;
  }
  return zulage;
}

/** Kinderzulage für einen Jahresbeitrag und eine Anzahl Kinder. */
export function kinderzulage(jahresbeitrag: number, kinder: number): number {
  if (jahresbeitrag < MINDESTBEITRAG || kinder <= 0) return 0;
  const jeKind = Math.min(jahresbeitrag * KINDERZULAGE.satz, KINDERZULAGE.hoechstens);
  return jeKind * kinder;
}

/** Höchste Grundzulage pro Jahr – für Überschriften und Kacheln. */
export const MAX_GRUNDZULAGE = grundzulage(FOERDERHOECHSTBEITRAG);

export const euro = (n: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
