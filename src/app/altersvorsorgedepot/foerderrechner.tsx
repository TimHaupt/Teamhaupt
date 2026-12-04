"use client";

import { useId, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import {
  FOERDERHOECHSTBEITRAG,
  MINDESTBEITRAG,
  STARTBONUS,
  euro,
  grundzulage,
  kinderzulage,
} from "./foerderung";

/**
 * Zulagenrechner. Rechnet bewusst nur die staatlichen Zulagen – keine
 * Renditeannahme, kein Steuervorteil. Beides hängt von Anlage und
 * persönlicher Steuer ab und gehört ins Gespräch, nicht in eine Werbezahl.
 */
export function Foerderrechner({
  terminHref,
  funnelHref,
  funnelText,
}: {
  terminHref: string;
  /** Ohne aktiven Admiral-Funnel: null → nur Termin. */
  funnelHref: string | null;
  funnelText: string;
}) {
  const [monat, setMonat] = useState(100);
  const [kinder, setKinder] = useState(0);
  const [jung, setJung] = useState(false);
  const [alter, setAlter] = useState(35);
  const ids = { monat: useId(), alter: useId(), jung: useId() };

  const jahr = monat * 12;
  const gz = grundzulage(jahr);
  const kz = kinderzulage(jahr, kinder);
  const zulageJahr = gz + kz;
  const quote = jahr > 0 ? Math.round((zulageJahr / jahr) * 100) : 0;
  const jahre = Math.max(0, 67 - alter);
  // Kinderzulage gibt es nur, solange Kindergeld fließt – ohne Kenntnis der
  // Kinderalter rechnen wir sie über die Laufzeit nicht hoch.
  const summeGrund = gz * jahre + (jung ? STARTBONUS.betrag : 0);

  const minMonat = MINDESTBEITRAG / 12;
  const maxMonat = FOERDERHOECHSTBEITRAG / 12;

  return (
    <div className="grid overflow-hidden rounded-xl border border-border bg-background lg:grid-cols-[1.1fr_1fr]">
      {/* Eingaben */}
      <div className="space-y-8 p-7 sm:p-9">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={ids.monat} className="text-[15px] font-medium text-foreground">
              Ihr Eigenbeitrag im Monat
            </label>
            <span className="display text-[1.9rem] leading-none text-foreground tabular-nums">
              {euro(monat)}
            </span>
          </div>
          <input
            id={ids.monat}
            type="range"
            min={minMonat}
            max={maxMonat}
            step={5}
            value={monat}
            onChange={(e) => setMonat(Number(e.target.value))}
            className="mt-5 w-full accent-[var(--brand)]"
          />
          <div className="mt-1.5 flex justify-between text-[12.5px] text-muted-foreground tabular-nums">
            <span>{euro(minMonat)}</span>
            <span>{euro(maxMonat)} = voll gefördert</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-7">
          <div>
            <p className="text-[15px] font-medium text-foreground">Kinder mit Kindergeld</p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              Die Kinderzulage geht an einen Elternteil.
            </p>
          </div>
          <div className="flex items-center gap-1" role="group" aria-label="Anzahl Kinder">
            <button
              type="button"
              onClick={() => setKinder((k) => Math.max(0, k - 1))}
              disabled={kinder === 0}
              aria-label="Ein Kind weniger"
              className="grid h-9 w-9 place-items-center rounded-md border border-border text-foreground transition-colors hover:border-brand disabled:opacity-35"
            >
              <Minus className="h-4 w-4" strokeWidth={1.8} />
            </button>
            <span className="w-9 text-center text-[17px] font-medium tabular-nums" aria-live="polite">
              {kinder}
            </span>
            <button
              type="button"
              onClick={() => setKinder((k) => Math.min(6, k + 1))}
              aria-label="Ein Kind mehr"
              className="grid h-9 w-9 place-items-center rounded-md border border-border text-foreground transition-colors hover:border-brand"
            >
              <Plus className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div className="grid gap-6 border-t border-border pt-7 sm:grid-cols-2">
          <div>
            <label htmlFor={ids.alter} className="text-[15px] font-medium text-foreground">
              Ihr Alter
            </label>
            <div className="mt-2 flex items-center gap-3">
              <input
                id={ids.alter}
                type="range"
                min={18}
                max={62}
                value={alter}
                onChange={(e) => {
                  const a = Number(e.target.value);
                  setAlter(a);
                  if (a >= STARTBONUS.unterAlter) setJung(false);
                }}
                className="w-full accent-[var(--brand)]"
              />
              <span className="w-10 text-right text-[17px] font-medium tabular-nums">{alter}</span>
            </div>
          </div>
          <label
            htmlFor={ids.jung}
            className={
              alter < STARTBONUS.unterAlter
                ? "flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-foreground"
                : "flex items-start gap-3 text-[14px] leading-snug text-muted-foreground opacity-50"
            }
          >
            <input
              id={ids.jung}
              type="checkbox"
              checked={jung}
              disabled={alter >= STARTBONUS.unterAlter}
              onChange={(e) => setJung(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[var(--brand)]"
            />
            <span>
              Startbonus mitnehmen
              <span className="block text-[12.5px] text-muted-foreground">
                einmalig {euro(STARTBONUS.betrag)} bei Abschluss unter {STARTBONUS.unterAlter}
              </span>
            </span>
          </label>
        </div>
      </div>

      {/* Ergebnis */}
      <div className="flex flex-col bg-brand-ink p-7 text-white sm:p-9">
        <p className="eyebrow text-brand-bright">Ihre Zulagen</p>
        <p className="display mt-4 text-[clamp(2.6rem,5vw,3.6rem)] leading-none tabular-nums" aria-live="polite">
          {euro(zulageJahr)}
          <span className="ml-2 text-[1rem] text-white/55">pro Jahr</span>
        </p>
        <p className="mt-3 text-[14.5px] text-white/70">
          Auf {euro(jahr)} Eigenbeitrag legt der Staat{" "}
          <strong className="font-medium text-white">{quote} %</strong> obendrauf.
        </p>

        <dl className="mt-8 space-y-3 border-t border-white/12 pt-6 text-[14.5px]">
          <div className="flex justify-between gap-4">
            <dt className="text-white/65">Grundzulage</dt>
            <dd className="tabular-nums">{euro(gz)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-white/65">
              Kinderzulage{kinder > 0 ? ` (${kinder} ${kinder === 1 ? "Kind" : "Kinder"})` : ""}
            </dt>
            <dd className="tabular-nums">{euro(kz)}</dd>
          </div>
          {jung && (
            <div className="flex justify-between gap-4">
              <dt className="text-white/65">Startbonus (einmalig)</dt>
              <dd className="tabular-nums">{euro(STARTBONUS.betrag)}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4 border-t border-white/12 pt-3">
            <dt className="text-white/65">Grundzulagen bis 67 ({jahre} Jahre)</dt>
            <dd className="font-medium text-brand-bright tabular-nums">{euro(summeGrund)}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-3 pt-9 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href={terminHref}
            className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3.5 text-[14.5px] font-medium text-brand-ink transition-colors hover:bg-white/90"
          >
            Beratungstermin buchen
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.8} />
          </a>
          {funnelHref && (
            <a
              href={funnelHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/25 px-6 py-3.5 text-[14.5px] font-medium text-white transition-colors hover:border-white/60"
            >
              {funnelText}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
