import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Weiterleitungen der alten WordPress-URLs (Stand der wp-sitemap 08/2026).
   * Muessen VOR der Domain-Umstellung deployt sein, damit Google-Treffer und
   * externe Links nicht ins Leere laufen. permanent: true = HTTP 308, Google
   * uebertraegt das Ranking auf das neue Ziel.
   */
  async redirects() {
    return [
      // Team und Karriere
      { source: "/unser-team", destination: "/ueber-uns", permanent: true },
      { source: "/karriere", destination: "/ueber-uns", permanent: true },
      {
        source: "/kundenberater-m-w-d",
        destination: "/ueber-uns",
        permanent: true,
      },

      // Zielgruppen
      {
        source: "/steuerberater-und-rechtsanwaelte",
        destination: "/kanzleien",
        permanent: true,
      },
      {
        source: "/rechtsanwaelte-steuerberater",
        destination: "/kanzleien",
        permanent: true,
      },

      // Produkte -> Leistungsbereiche (Anker = service-Slugs)
      // /kfz-versicherung ist seit 11/2026 eine eigene Seite (kein Menuepunkt).
      {
        source: "/deine-kfz-versicherung",
        destination: "/kfz-versicherung",
        permanent: true,
      },
      // Ratgeberartikel der alten Seite, lief im 11/2026 auf 404.
      {
        source: "/die-kuendigung-der-autoversicherung",
        destination: "/kfz-versicherung",
        permanent: true,
      },
      {
        source: "/hdi-privatschutz",
        destination: "/leistungen#privat",
        permanent: true,
      },
      {
        source: "/copy-privatschutz",
        destination: "/leistungen#privat",
        permanent: true,
      },
      // Seit 09/2026 gibt es eine eigene Cyberseite – vorher Leistungen.
      {
        source: "/cyber-security-2",
        destination: "/cybersecurity",
        permanent: true,
      },
      { source: "/hdi-compact", destination: "/leistungen", permanent: true },
      { source: "/clever-invest", destination: "/leistungen", permanent: true },

      // Termin- und Feedback-Seiten
      {
        source: "/termin-anfragen",
        destination: "/kontakt#termin",
        permanent: true,
      },
      {
        source: "/termin-kfz",
        destination: "/kontakt#termin",
        permanent: true,
      },
      { source: "/kundenbewertungen", destination: "/", permanent: true },
      { source: "/dankesseite", destination: "/", permanent: true },
      { source: "/test", destination: "/", permanent: true },

      // Die Linkseite liegt in Admiral (kundenserviceUrl in src/lib/site.ts).
      // /links lief im 11/2026 auf 404. Nicht permanent, falls die Seite
      // in Admiral einmal umzieht.
      {
        source: "/links",
        destination: "https://admiral.tim-haupt.de/links",
        permanent: false,
      },

      // Blog-Reste des WordPress-Themes (Demo-Inhalte) pauschal zur Startseite
      { source: "/campaign/:slug*", destination: "/", permanent: true },
      { source: "/news-updates/:slug*", destination: "/", permanent: true },
      { source: "/uncategorized/:slug*", destination: "/", permanent: true },

      // WordPress-Archivseiten. Standen nicht in der wp-sitemap, werden aber
      // noch aufgerufen: /category/news-updates lief im 09/2026 auf 404
      // (Vercel Analytics). /tag, /author und /feed sind dieselbe Sorte.
      { source: "/category/:slug*", destination: "/", permanent: true },
      { source: "/tag/:slug*", destination: "/", permanent: true },
      { source: "/author/:slug*", destination: "/", permanent: true },
      { source: "/feed/:slug*", destination: "/", permanent: true },
      // Kommentar-Feed und alte Sitemap, liefen im 12/2026 auf 404.
      { source: "/comments/feed", destination: "/", permanent: true },
      {
        source: "/wp-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
