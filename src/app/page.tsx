import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Car,
  ChevronDown,
  FileWarning,
  HeartPulse,
  Home,
  LayoutDashboard,
  Mail,
  PencilLine,
  Phone,
  Scale,
  TrendingUp,
} from "lucide-react";
import { Hero } from "@/components/site/hero";
import { Weihnachtsgruss } from "@/components/site/weihnachtsgruss";
import { Section } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/json-ld";
import { faqSchema, graph } from "@/lib/schema";
import ScrollTextHighlight from "@/components/originkit/scroll-text-highlight";
import {
  advantages,
  faqs,
  provenExpert,
  phoneHoursCompact,
  schadenArten,
  schadenMelden,
  schadenmanagerin,
  kundenserviceUrl,
  selfservice,
  services,
  bookingUrl,
  site,
  steps,
  team,
  testimonials,
} from "@/lib/site";
import { MAX_GRUNDZULAGE, euro } from "@/app/altersvorsorgedepot/foerderung";

const icons = {
  Home,
  Building2,
  TrendingUp,
  Car,
  HeartPulse,
  Scale,
  FileWarning,
  PencilLine,
  CalendarCheck,
  LayoutDashboard,
} as const;

type IconName = keyof typeof icons;

export default function HomePage() {
  return (
    <>
      {/* Fragen und Antworten maschinenlesbar – Grundlage fuer FAQ-Rich-Results
          und fuer Zitate durch KI-Assistenten. */}
      <JsonLd data={graph(faqSchema())} />
      <Hero />
      <Weihnachtsgruss />

      {/* ── Selfservice ────────────────────────────────── */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-3">
            {selfservice.map((s) => {
              const Icon = icons[s.icon as IconName];
              const inner = (
                <>
                  <span className="mb-4 inline-flex text-brand-text">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
                  </span>
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-[16px] font-medium text-foreground">
                      {s.title}
                    </span>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-muted-foreground">
                    {s.text}
                  </span>
                </>
              );

              const cls =
                "group flex flex-col bg-background px-7 py-7 transition-colors hover:bg-accent";

              return "internal" in s && s.internal ? (
                <a key={s.title} href={s.href} className={cls}>
                  {inner}
                </a>
              ) : (
                <a
                  key={s.title}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              );
            })}
          </div>
          {/* Alle Services gesammelt auf der Kundenservice-Seite in Admiral */}
          <div className="flex flex-col gap-4 border-t border-border py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[44rem] text-[14.5px] leading-relaxed text-muted-foreground">
              <span className="block font-medium text-foreground">
                Kundenservice unserer Agentur in Erfurt
              </span>
              Schäden melden, Daten ändern, Termin buchen oder mit uns chatten –
              direkt bei uns, nicht über die zentrale{" "}
              <span className="whitespace-nowrap">HDI-Hotline</span>.
            </p>
            <a
              href={kundenserviceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-md border border-border px-5 py-3 text-[14px] font-medium text-foreground transition-colors hover:border-brand-text hover:text-brand-text sm:self-auto"
            >
              Zum Agentur-Kundenservice
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </a>
          </div>
        </div>
      </section>

      {/* ── Haltung ────────────────────────────────────── */}
      <section className="bg-background">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <div className="grid gap-10 border-b border-border py-14 sm:py-16 lg:grid-cols-[auto_1fr] lg:gap-20">
            <p className="eyebrow lg:pt-3">Unsere Haltung</p>
            <ScrollTextHighlight
              text="Wir verkaufen keine Policen. Wir sorgen dafür, dass Sie im Ernstfall nicht allein dastehen – mit ehrlicher Beratung, festen Ansprechpartnern und einem Team, das Sie beim Namen kennt."
              highlightColor="var(--brand)"
              className="display max-w-[46rem] text-[clamp(1.45rem,2.6vw,2rem)]"
            />
          </div>
        </div>
      </section>

      {/* ── Inhaber ────────────────────────────────────── */}
      <Section tone="paper">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Ihr Ansprechpartner</p>
            <h2 className="display mt-5 text-[clamp(1.65rem,2.9vw,2.35rem)] text-foreground">
              Tim Haupt
            </h2>
            <p className="mt-2 text-[14px] text-muted-foreground">
              Inhaber der HDI Generalvertretung · {site.city}
            </p>

            <div className="mt-8 space-y-5 text-[16.5px] leading-[1.8] text-muted-foreground">
              <p>
                Versicherung ist für mich Vertrauenssache. Als ich diese Agentur
                gegründet habe, hatte ich ein klares Ziel: Beratung, die ehrlich
                ist, Entscheidungen, die schnell fallen – und Menschen, die man
                beim Namen kennt.
              </p>
              <p>
                Genau dafür stehen mein Team und ich, jeden Tag hier in{" "}
                {site.city}. Kein anonymer Konzern-Service, sondern feste
                Ansprechpartner, die bleiben.
              </p>
            </div>

            <blockquote className="display mt-9 border-l border-brand pl-6 text-[clamp(1.15rem,1.8vw,1.4rem)] italic text-foreground">
              Bei mir sind Sie keine Vertragsnummer. Sie sind mein Kunde – und
              das spüren Sie in jedem Gespräch.
            </blockquote>

            <Link
              href={bookingUrl("Tim Haupt")}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-2.5 rounded-md bg-brand px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-brand-ink"
            >
              Termin bei Tim Haupt buchen
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
          </div>

          <div className="order-1 lg:order-2">
            <div className="mx-auto max-w-[26rem] lg:mx-0 lg:ml-auto">
              <Image
                src="/img/team/tim-haupt.jpg"
                alt="Tim Haupt, Inhaber der HDI Generalvertretung Erfurt"
                width={520}
                height={650}
                sizes="(max-width: 1024px) 80vw, 26rem"
                className="w-full rounded-lg"
              />
              <div className="mt-7 border-t border-border pt-5">
                <Image
                  src="/img/siegel.png"
                  alt="Gütesiegel gut beraten – ausgezeichnet für engagierte Weiterbildung"
                  width={626}
                  height={204}
                  sizes="210px"
                  className="h-auto w-[210px]"
                />
                <p className="mt-4 max-w-[24rem] text-[13.5px] leading-relaxed text-muted-foreground">
                  Ausgezeichnet für engagierte Weiterbildung – eine Initiative
                  der deutschen Versicherungswirtschaft.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Leistungen ─────────────────────────────────── */}
      <Section
        eyebrow={`${services.length} Bereiche`}
        title="Wobei wir Sie unterstützen"
        lead="Ob privat, geschäftlich oder für Ihre Zukunft – wir erklären verständlich, was Sie wirklich brauchen."
      >
        <div className="mt-10 grid grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon as IconName];
            return (
              <Link
                key={s.slug}
                href={`/leistungen#${s.slug}`}
                className="group flex flex-col bg-background px-7 py-7 transition-colors hover:bg-accent"
              >
                <span className="mb-5 inline-flex text-brand-text">
                  <Icon className="h-6 w-6" strokeWidth={1.4} />
                </span>
                <h3 className="text-[17px] font-medium text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-[1.7] text-muted-foreground">
                  {s.teaser}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] text-brand-text">
                  Mehr erfahren
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Hinweis aufs Altersvorsorgedepot – interner Link mit Suchbegriff im
            Linktext stärkt die Landingpage. Nach der Startphase 2027 prüfen,
            ob er noch „neu“ ist. */}
        <Link
          href="/altersvorsorgedepot"
          className="group mt-6 flex flex-col gap-4 rounded-lg border border-border bg-muted px-7 py-6 transition-colors hover:border-brand sm:flex-row sm:items-center sm:justify-between sm:gap-8"
        >
          <div>
            <p className="eyebrow text-brand-text">Neu ab 1. Januar 2027</p>
            <p className="mt-2 text-[16px] leading-snug text-foreground">
              Das Altersvorsorgedepot löst die Riester-Rente ab – mit bis zu{" "}
              {euro(MAX_GRUNDZULAGE)} Zulage im Jahr und mehr für jedes Kind.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-brand-text">
            Altersvorsorgedepot: Zulagen berechnen
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </span>
        </Link>
      </Section>

      {/* ── Unterschied ────────────────────────────────── */}
      <Section
        tone="paper"
        eyebrow="Der Unterschied"
        title="Warum Kunden zu uns wechseln"
      >
        <div className="mt-10 grid gap-x-14 gap-y-8 sm:grid-cols-2">
          {advantages.map((a, i) => (
            <div key={a.title} className="border-t border-border pt-5">
              <span className="display text-[15px] text-brand-text tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2.5 text-[17px] font-medium text-foreground">
                {a.title}
              </h3>
              <p className="mt-2 max-w-[34rem] text-[15px] leading-[1.75] text-muted-foreground">
                {a.text}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/kontakt#termin"
          className="group mt-10 inline-flex items-center gap-2 text-[15px] text-brand-text"
        >
          Überzeugen Sie sich im Erstgespräch – Termin vereinbaren
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </Link>
      </Section>

      {/* ── Schadensfall ───────────────────────────────── */}
      <Section id="schaden" tone="dark">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-brand-bright">Im Schadensfall</p>
            <h2 className="display mt-5 text-[clamp(1.65rem,2.9vw,2.35rem)] text-white">
              Eine Ansprechpartnerin,
              <br />
              die Sie kennt
            </h2>
            <div className="mt-7 space-y-5 text-[16.5px] leading-[1.8] text-white/60">
              <p>
                Wasserschaden in der Wohnung, Auffahrunfall auf dem Weg zur
                Arbeit: Situationen, in denen niemand Lust auf Formulare und
                Warteschleifen hat.
              </p>
              <p>
                Normalerweise nimmt unsere Schadenmanagerin{" "}
                {schadenmanagerin.name} Ihren Fall auf, kennt Ihren Vertrag und
                bleibt Ihre Ansprechpartnerin, bis alles geklärt ist.
              </p>
              <p>
                Aktuell ist sie in Elternzeit. Bis zu ihrer Rückkehr kümmert
                sich Ihr Ansprechpartner im #TeamHaupt um Ihren Schaden –
                erreichbar über unsere Zentrale.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-md bg-white px-6 py-3.5 text-[14px] font-medium text-brand-ink tabular-nums transition-colors hover:bg-white/90"
              >
                <Phone className="h-4 w-4" strokeWidth={1.8} />
                {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="inline-flex items-center gap-2.5 rounded-md border border-white/25 px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:border-white/60"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} />
                E-Mail schreiben
              </a>
            </div>
          </div>

          {/* Schaden direkt melden */}
          <div className="border-t border-white/12 pt-9 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <p className="eyebrow text-brand-bright">Schaden online melden</p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/50">
              {schadenMelden.text}.
            </p>
            <ul className="mt-8">
              {schadenArten.map((art) => (
                <li key={art}>
                  <a
                    href={schadenMelden.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-white/10 py-4 text-[15.5px] text-white/85 transition-colors hover:text-white"
                  >
                    {art}
                    <ArrowUpRight
                      className="h-4 w-4 text-white/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      strokeWidth={1.6}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── Team (kompakt – volle Ansicht auf /ueber-uns) ── */}
      <Section
        id="team"
        eyebrow="Das Team"
        title="Menschen, keine Hotline"
        lead="Buchen Sie direkt einen Termin im Kalender Ihres Ansprechpartners – ohne Rückruf-Warterei."
      >
        <div className="mt-10 grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-6">
          {team
            .filter((m) => m.booking)
            .map((m) => (
              <a
                key={m.name}
                href={m.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-background"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Sanfter Übergang in den Textstreifen, ohne das Gesicht
                      abzudunkeln. */}
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-[linear-gradient(to_top,var(--brand-ink)_0%,transparent_100%)]" />
                </div>
                <div className="bg-brand-ink px-4 py-4">
                  <span className="block text-[13.5px] font-medium text-white">
                    {m.name}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] leading-snug text-white/60">
                    {m.role}
                  </span>
                  {m.focus && (
                    <span className="line-clamp-1 text-[11.5px] leading-snug text-white/60">
                      {m.focus}
                    </span>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-brand-bright">
                    Termin buchen
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                    />
                  </span>
                </div>
              </a>
            ))}
        </div>

        <Link
          href="/ueber-uns#team"
          className="group mt-8 inline-flex items-center gap-2 text-[14.5px] text-brand-text"
        >
          Das ganze Team mit Fotos ansehen
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </Link>
      </Section>

      {/* ── Kanzleien ──────────────────────────────────── */}
      <Section
        tone="paper"
        eyebrow="Spezialgebiet"
        title="Für Steuerberater und Rechtsanwälte"
        lead="Kanzleien haben Haftungsrisiken, die man wirklich verstehen muss. Mitglieder von DAV und StbV erhalten bei uns zusätzlich Sonderkonditionen."
      >
        <div className="mt-10 grid gap-x-14 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Vermögensschadenhaftpflicht", "Der Kern jeder Kanzleiabsicherung – passend zur Sozietätsform."],
            ["Büro und Betrieb", "Inventar, Elektronik, Betriebsunterbrechung."],
            ["Cyber-Schutz", "Mandantendaten sind das sensibelste Gut einer Kanzlei."],
            ["Sonderkonditionen", "Exklusive Sätze für Mitglieder von DAV und StbV."],
          ].map(([t, d]) => (
            <div key={t} className="border-t border-border pt-5">
              <h3 className="text-[15.5px] font-medium text-foreground">{t}</h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-muted-foreground">
                {d}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3">
          <Link
            href="/kanzleien"
            className="group inline-flex items-center gap-2 text-[14.5px] text-brand-text"
          >
            Mehr für Kanzleien – inkl. Case Study
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </Link>
          <Link
            href="/heilberufe"
            className="group inline-flex items-center gap-2 text-[14.5px] text-brand-text"
          >
            Auch spezialisiert: Heilberufe
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </Link>
        </div>
      </Section>

      {/* ── Vertrauen: Kundenstimme + ProvenExpert ─────── */}
      <Section eyebrow="Vertrauen" title="Was Kunden sagen">
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          {testimonials[0] && (
            <figure>
              <blockquote className="display text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.5] text-foreground">
                &bdquo;{testimonials[0].quote}&ldquo;
              </blockquote>
              <figcaption className="mt-6 text-[14px] text-muted-foreground">
                <span className="block font-medium text-foreground">
                  {testimonials[0].name}
                </span>
                {testimonials[0].role}
              </figcaption>
            </figure>
          )}

          <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <p className="eyebrow">ProvenExpert</p>
            <p className="display mt-5 text-[clamp(1.7rem,2.7vw,2.2rem)] text-brand-text tabular-nums">
              {provenExpert.rating.toLocaleString("de-DE", {
                minimumFractionDigits: 2,
              })}
              <span className="text-[0.55em] text-muted-foreground"> / 5</span>
            </p>
            <dl className="mt-6 space-y-2.5">
              <div className="flex justify-between gap-6 border-b border-border pb-2.5 text-[14.5px]">
                <dt className="text-muted-foreground">Bewertungen</dt>
                <dd className="text-foreground tabular-nums">
                  {provenExpert.count}
                </dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-border pb-2.5 text-[14.5px]">
                <dt className="text-muted-foreground">Empfehlungsquote</dt>
                <dd className="text-foreground tabular-nums">
                  {provenExpert.recommendationRate} %
                </dd>
              </div>
            </dl>
            <a
              href={provenExpert.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-1.5 text-[14px] text-brand-text"
            >
              Profil auf ProvenExpert ansehen
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </a>
            <Link
              href="/kontakt#termin"
              className="group mt-5 inline-flex items-center gap-1.5 text-[14px] text-brand-text"
            >
              Selbst überzeugen – Termin vereinbaren
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </div>
      </Section>

      {/* ── Ablauf ─────────────────────────────────────── */}
      <Section
        tone="paper"
        eyebrow="In drei Schritten"
        title="So einfach kommen Sie zu Ihrem Schutz"
      >
        <div className="mt-10 grid gap-x-14 gap-y-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="border-t border-border pt-5">
              <span className="display text-[15px] text-brand-text tabular-nums">
                {s.n}
              </span>
              <h3 className="mt-2.5 text-[17px] font-medium text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.75] text-muted-foreground">
                {s.text}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/kontakt#termin"
          className="group mt-10 inline-flex items-center gap-2 text-[15px] text-brand-text"
        >
          Schritt 1 beginnt hier – Termin vereinbaren
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </Link>
      </Section>

      {/* ── FAQ ────────────────────────────────────────── */}
      <Section eyebrow="Häufige Fragen" title="Das fragen uns Kunden am häufigsten">
        {/* Natives <details> wie auf /kanzleien und /heilberufe: bringt
            aria-expanded und das Ausblenden geschlossener Antworten von
            selbst mit und spart die Client-Komponente im Bundle. */}
        <div className="mt-8 max-w-[52rem]">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border">
              <summary className="flex cursor-pointer items-center justify-between list-none py-6 text-[16.5px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180 text-muted-foreground"
                  strokeWidth={1.8}
                />
              </summary>
              <p className="pb-6 text-[15.5px] leading-[1.75] text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </Section>

      {/* ── Abschluss: gruene CI-Flaeche wie auf den Angebotsunterlagen ── */}
      <CtaSection
        eyebrow="Ihr nächster Schritt"
        title={
          <>
            Reden wir über das,
            <br />
            was Ihnen wichtig ist.
          </>
        }
        lead={
          <>
            Das Erstgespräch ist kostenlos und unverbindlich – vor Ort in{" "}
            {site.city}, telefonisch oder per Videocall.
          </>
        }
      >
        <Link
          href="/kontakt#termin"
          className="group inline-flex items-center gap-2.5 rounded-md bg-white px-7 py-4 text-[14.5px] font-medium text-brand-ink transition-colors hover:bg-white/90"
        >
          Termin vereinbaren
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </Link>
        <a
          href={site.phoneHref}
          className="inline-flex items-center gap-2.5 rounded-md border border-white/40 px-7 py-4 text-[14.5px] font-medium text-white tabular-nums transition-colors hover:border-white"
        >
          <Phone className="h-4 w-4" strokeWidth={1.8} />
          {site.phone}
        </a>
        {/* w-full drueckt die Zeile unter die Buttons – wer abends anruft,
            soll nicht ins Leere laufen. */}
        <p className="w-full text-[13px] text-white/55 lg:text-right">
          Telefonisch erreichbar: {phoneHoursCompact}
        </p>
      </CtaSection>
    </>
  );
}
