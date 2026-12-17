"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/components/lib/utils";
import FocusReveal from "@/components/originkit/focus-reveal";
import { ProvenExpertBadge } from "@/components/site/proven-expert";
import { site, stats } from "@/lib/site";

/**
 * Einblenden per CSS-Transition: Der Hero ist der wichtigste Bereich der Seite
 * und darf nicht davon abhängen, dass eine Animations-Runtime durchläuft.
 */
function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function Hero() {
  const mounted = useMounted();

  const rise = (delay: string) =>
    cn(
      "transition-[opacity,transform] duration-[900ms] ease-out motion-reduce:transition-none",
      delay,
      mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
    );

  return (
    <section className="relative isolate overflow-hidden bg-brand-ink [--foto:min(67vw,26rem)]">
      {/* Teamfoto: immer das GANZE Gruppenfoto (2000 x 1342), damit niemand
          abgeschnitten wird – Lisa steht ganz links, Amanuel ganz rechts. Die
          Raender laufen per Maske in die dunkle Flaeche aus.
          Mobil: eigenes Band ueber dem Text (Hoehe = --foto, dieselbe Variable
          schiebt unten den Text darunter). Ab lg: rechts neben dem Text, die
          Breite ist so gewaehlt, dass Lisas Gesicht neben der Textspalte liegt. */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-[5.5rem] h-[var(--foto)] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_70%,transparent)] lg:left-auto lg:right-0 lg:top-28 lg:aspect-[2000/1342] lg:h-auto lg:w-[60vw] lg:[mask-image:linear-gradient(to_right,transparent,black_16%),linear-gradient(to_bottom,transparent,black_16%,black_68%,transparent)] xl:top-24 xl:w-[55vw]">
          <Image
            src="/img/team-buero-2026.jpg"
            alt=""
            aria-hidden
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 60vw"
            // Gruppenfoto im hellen Buero (2026): leicht abgedunkelt, damit es in
            // den dunklen Hero passt; das alte team-dunkel.jpg bleibt als Rueckfall.
            className="object-cover object-[50%_30%] opacity-85 brightness-[0.85]"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,var(--brand-ink),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_16%_30%,rgba(104,160,64,0.15),transparent_52%)]" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-6 pb-16 pt-[calc(var(--foto)+6.5rem)] sm:pb-20 lg:px-10 lg:pb-24 lg:pt-36">
        <div className="max-w-[38rem] lg:max-w-[24rem] xl:max-w-[35rem]">
          <p className={cn("eyebrow text-brand-bright", rise("delay-0"))}>
            HDI Generalvertretung · Erfurt
          </p>

          {/* Zeichen schaerfen sich aus weichem Blur in den Fokus.
              FocusReveal blendet den Text notfalls per Timeout ein, falls die
              Animation nicht anlaeuft – die Ueberschrift darf nie unsichtbar
              bleiben. */}
          {/* Beide Zeilen liegen in EINER h1: FocusReveal setzt je ein
              aria-label und versteckt die Zeichen-Spans, der Name der
              Ueberschrift setzt sich daraus zum vollen Satz zusammen.
              Zwei getrennte Elemente ergaeben sonst die Fragment-H1
              "Versicherung ist". */}
          <h1 className="mt-6 text-[clamp(2.3rem,5vw,3.8rem)]">
            <FocusReveal
              as="span"
              text="Versicherung ist"
              className="display text-white"
              blur={16}
              transition={{ duration: 0.55, delay: 0.2, staggerChildren: 0.03 }}
            />
            <FocusReveal
              as="span"
              text="Vertrauenssache."
              className="display block text-white"
              blur={16}
              transition={{ duration: 0.55, delay: 0.68, staggerChildren: 0.03 }}
            />
          </h1>

          <p
            className={cn(
              "mt-7 max-w-[31rem] text-[17px] leading-[1.75] text-white/65",
              rise("delay-200"),
            )}
          >
            Ob private Vorsorge, Firmenschutz oder der Ernstfall: Sie bekommen
            ehrliche Beratung und feste Ansprechpartner – keine anonyme
            Hotline, sondern ein Team, das Sie beim Namen kennt.
          </p>

          <div className={cn("mt-10 flex flex-wrap items-center gap-3", rise("delay-300"))}>
            <Link
              href="/kontakt#termin"
              className="group inline-flex items-center gap-2.5 rounded-md bg-white px-7 py-4 xl:px-6 text-[14.5px] font-medium text-brand-ink transition-colors hover:bg-white/90"
            >
              Termin vereinbaren
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-md border border-white/25 px-7 py-4 xl:px-6 text-[14.5px] font-medium text-white tabular-nums transition-colors hover:border-white/60"
            >
              <Phone className="h-4 w-4" strokeWidth={1.8} />
              {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-md border border-white/25 px-7 py-4 xl:px-6 text-[14.5px] font-medium text-white transition-colors hover:border-white/60"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              WhatsApp
            </a>
          </div>

          {/* Risiko-Umkehr direkt am ersten Kontaktpunkt – die Aussage steht
              sonst erst im FAQ und im Schluss-CTA ganz unten. */}
          <p className={cn("mt-3 text-[13.5px] text-white/50", rise("delay-400"))}>
            Erstgespräch kostenlos und unverbindlich – vor Ort, telefonisch
            oder per Video.
          </p>

          <div className={cn("mt-10", rise("delay-500"))}>
            <ProvenExpertBadge tone="dark" />
          </div>
        </div>

        {/* Kennzahlen als ruhige Zeile statt bunter Kacheln */}
        <dl
          className={cn(
            "mt-14 grid max-w-[54rem] grid-cols-1 gap-px border-t border-white/12 sm:grid-cols-3",
            rise("delay-700"),
          )}
        >
          {stats.map((s) => (
            <div key={s.label} className="pt-7 sm:pr-8">
              <dd className="display text-[clamp(1.6rem,2.6vw,2.1rem)] text-white tabular-nums">
                {s.value}
              </dd>
              <dt className="mt-2 text-[13.5px] leading-snug text-white/50">
                {s.label}
                <span className="block text-white/45">{s.note}</span>
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
