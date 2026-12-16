import { useSyncExternalStore } from "react";

/**
 * Weihnachten 2026: gemeinsame Daten fuer Laufband und Block auf der Startseite.
 * Beides blendet sich am ersten Arbeitstag im neuen Jahr von selbst aus; danach
 * diese Datei, weihnachtsgruss.tsx, weihnachts-laufband.tsx und das Bild entfernen.
 */

/** Beginn des 04.01.2027 in deutscher Zeit (MEZ = UTC+1). */
const ENDE = Date.parse("2027-01-04T00:00:00+01:00");

/** Feiertagszeiten 2026/27 – dieselben wie im Weihnachtsnewsletter. */
export const feiertagszeiten = [
  { day: "Mittwoch, 23.12.", time: "09:00 – 12:00 Uhr" },
  { day: "24.12. bis 03.01.", time: "Geschlossen" },
  { day: "Ab Montag, 04.01.", time: "Wieder für Sie da" },
] as const;

const nieAendern = () => () => {};
const imBrowser = () => Date.now() < ENDE;
/** Die Seiten sind statisch gebaut: beim Bauen gilt die Saison als aktiv. */
const beimBauen = () => true;

export function useWeihnachtszeit() {
  return useSyncExternalStore(nieAendern, imBrowser, beimBauen);
}
