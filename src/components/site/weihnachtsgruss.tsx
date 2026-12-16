"use client";

import Image from "next/image";
import { openingHours, openingHoursNote } from "@/lib/site";
import { feiertagszeiten, useWeihnachtszeit } from "@/lib/weihnachten";

/**
 * Weihnachtsgruss mit Oeffnungszeiten, direkt unter dem Hero der Startseite.
 * Saisonal, siehe src/lib/weihnachten.ts.
 */
function Zeiten({
  titel,
  zeilen,
}: {
  titel: string;
  zeilen: readonly { day: string; time: string }[];
}) {
  return (
    <div>
      <h3 className="eyebrow text-brand-bright">{titel}</h3>
      <dl className="mt-4">
        {zeilen.map((z) => (
          <div
            key={z.day}
            className="flex justify-between gap-6 border-b border-white/15! py-2.5 text-[15px]"
          >
            <dt className="text-white/65">{z.day}</dt>
            <dd className="text-right text-white tabular-nums">{z.time}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Weihnachtsgruss() {
  const aktiv = useWeihnachtszeit();
  if (!aktiv) return null;

  return (
    <section
      id="weihnachten"
      className="scroll-mt-[72px] border-t border-white/15! bg-brand-ink text-white"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-14 sm:py-16 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* Bild immer im Ganzen zeigen: Gruss, Anschrift und der Hinweis
              "Bildmotiv KI-generiert" stehen mit im Motiv. */}
          <Image
            src="/img/weihnachten-2026.jpg"
            alt="Verschneiter Erfurter Domplatz am Abend mit Weihnachtsbaum, Dom, Severikirche und Autos dick in Polster eingepackt. Aufschrift: Frohe Weihnachten und einen guten Rutsch ins neue Jahr! Bildmotiv KI-generiert."
            width={1567}
            height={1004}
            sizes="(max-width: 1024px) 100vw, 660px"
            className="h-auto w-full rounded-md"
          />

          <div>
            <h2 className="display text-balance text-[clamp(1.65rem,2.9vw,2.35rem)] text-white">
              Wir wünschen Ihnen eine frohe Weihnacht
            </h2>
            <p className="mt-4 text-[16px] leading-[1.75] text-white/65">
              Danke für Ihr Vertrauen in diesem Jahr. Kommen Sie gut und sicher
              ins neue – Ihr #TeamHaupt.
            </p>

            <div className="mt-8 space-y-8">
              <Zeiten titel="Über die Feiertage" zeilen={feiertagszeiten} />
              <div>
                <Zeiten titel="Unsere Öffnungszeiten" zeilen={openingHours} />
                <p className="mt-3 text-[14px] text-white/55">{openingHoursNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
