import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "About MAHADEV777 – Live Matka Result Dashboard";
const DESCRIPTION =
  "What MAHADEV777 is: a live matka result dashboard for 14 day and night markets, starline sessions, the jackpot board, jodi and pana charts, and the game rate table.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "About MAHADEV777" }],
  },
};

const LINKS = [
  { href: "/markets", label: "All market results" },
  { href: "/charts", label: "Jodi and pana chart" },
  { href: "/starline", label: "Starline sessions" },
  { href: "/jackpot", label: "Jackpot board" },
  { href: "/rates", label: "Game rates" },
  { href: "/winners", label: "Winners" },
  { href: "/faq", label: "FAQ" },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: TITLE,
    description: DESCRIPTION,
    publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader active="/about" />
      <PageSchema name="About MAHADEV777" path="/about" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">About</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">About MAHADEV777</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            A single dashboard for live matka results, charts and rates — open to everyone, all seven
            days.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-sm leading-7 text-muted-foreground">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">What this site shows</h2>
          <p>
            MAHADEV777 shows live results for the regular day and night markets, the starline session
            board, the hourly jackpot board, the jodi and pana chart, and the current game rate table.
            Every section reads from the same result feed, so the numbers on one page match the numbers
            on another.
          </p>
          <h2 className="pt-2 font-display text-2xl font-semibold text-brand-ink">What this site does not do</h2>
          <p>
            This is an information dashboard. It does not collect stakes, take deposits, run bets or pay
            out winnings. It has no betting form, no wallet and no payment page. Readers use it to check
            declared results and records.
          </p>
          <h2 className="pt-2 font-display text-2xl font-semibold text-brand-ink">How the pages are built</h2>
          <p>
            The site runs on Next.js. Market pages are rendered on the server with the latest result, so
            a search engine and a reader see the same content. The home dashboard refreshes in the
            browser every 30 seconds.
          </p>
          <h2 className="pt-2 font-display text-2xl font-semibold text-brand-ink">Contact</h2>
          <p>
            Call{" "}
            <a href="tel:+918143175017" className="font-semibold text-brand-brown hover:underline">
              +91 81431 75017
            </a>{" "}
            or message us on WhatsApp for help with results and the app.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">Explore the site</h2>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="lift gold-hairline rounded-lg border border-border/80 bg-card px-3 py-2.5 text-sm font-semibold hover:text-brand-brown"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-border/80 bg-card p-5 shadow-premium">
          <p className="text-sm text-muted-foreground">
            Get the app to follow the board on your phone.
          </p>
          <a
            href={APP_DOWNLOAD_URL}
            className="btn-shine mt-3 inline-flex h-11 items-center gap-2 rounded-md bg-gradient-to-r from-brand-gold via-amber-300 to-brand-gold px-5 text-sm font-bold text-brand-deep shadow-gold"
          >
            Download App
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
