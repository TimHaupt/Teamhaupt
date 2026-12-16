"use client";

import Link from "next/link";
import { ArrowRight, Snowflake, Star } from "lucide-react";
import { cn } from "@/components/lib/utils";
import { useWeihnachtszeit } from "@/lib/weihnachten";

/**
 * Weihnachtliches Laufband mit den Feiertagszeiten ueber der Navigation.
 * Fuehrt zum Weihnachtsblock auf der Startseite. Saisonal, siehe
 * src/lib/weihnachten.ts.
 */
const BOTSCHAFTEN = [
  "Frohe Weihnachten wünscht #TeamHaupt",
  "Mittwoch, 23.12. von 9 bis 12 Uhr geöffnet",
  "24.12. bis 03.01. geschlossen",
  "Ab Montag, 04.01. sind wir wieder für Sie da",
];

/** Doppelt, damit eine Haelfte der Spur auch breite Bildschirme fuellt. */
const SPUR = [...BOTSCHAFTEN, ...BOTSCHAFTEN];

export function WeihnachtsLaufband({ eingeklappt }: { eingeklappt: boolean }) {
  const aktiv = useWeihnachtszeit();
  if (!aktiv) return null;

  return (
    // Beim Scrollen klappt das Band weg, damit die Kopfzeile wieder ihre
    // normale Hoehe hat; oben auf der Seite ist es wieder da.
    <div
      className={cn(
        "grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
        eingeklappt ? "grid-rows-[0fr]" : "grid-rows-[1fr]",
      )}
    >
      <div className="overflow-hidden">
        <Link
          href="/#weihnachten"
          aria-label="Frohe Weihnachten! Am 23.12. von 9 bis 12 Uhr geöffnet, 24.12. bis 03.01. geschlossen, ab 04.01. wieder für Sie da. Zu den Öffnungszeiten"
          tabIndex={eingeklappt ? -1 : undefined}
          className="group flex h-9 items-center bg-[#8e1b1f] text-[13px] text-white"
        >
          {/* Laufende Zeile: zwei gleiche Haelften, die um -50 % wandern –
              so schliesst das Band nahtlos an. Bei reduzierter Bewegung steht
              stattdessen ein ruhiger Satz in der Mitte. */}
          <span
            aria-hidden
            className="relative flex min-w-0 flex-1 overflow-hidden motion-reduce:hidden"
          >
            <span className="flex shrink-0 animate-[laufband_80s_linear_infinite] group-hover:[animation-play-state:paused]">
              {[0, 1].map((haelfte) => (
                <span key={haelfte} className="flex shrink-0">
                  {SPUR.map((text, i) => (
                    <span key={i} className="flex shrink-0 items-center whitespace-nowrap">
                      <span className="px-6">{text}</span>
                      {i % 2 === 0 ? (
                        <Star className="h-3.5 w-3.5 fill-[#f3cf7a] text-[#f3cf7a]" />
                      ) : (
                        <Snowflake className="h-3.5 w-3.5 text-white/85" strokeWidth={1.8} />
                      )}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </span>
          <span
            aria-hidden
            className="hidden flex-1 truncate px-6 text-center motion-reduce:block"
          >
            24.12. bis 03.01. geschlossen, ab 04.01. wieder da
          </span>

          <span
            aria-hidden
            className="flex h-full shrink-0 items-center gap-1.5 bg-brand-ink px-4 font-medium sm:px-6"
          >
            <span className="hidden sm:inline">Öffnungszeiten</span>
            <span className="sm:hidden">Zeiten</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </span>
        </Link>
      </div>
    </div>
  );
}
