import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, PhoneCall } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, breadcrumbList } from "@/lib/seo";
import { ALL_SEO_PAGES } from "@/lib/seo-pages";

const PATH = "/site-map";
const TITLE = "Site Map – Every Page on MAHADEV777";
const DESCRIPTION =
  "A plain list of every page on MAHADEV777: all market result pages, the chart room, starline, jackpot, game rates, winners, guides and policy pages.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 site map" }],
  },
};

const CORE = [
  { href: "/", label: "Live result dashboard" },
  { href: "/markets", label: "All markets" },
  { href: "/charts", label: "Jodi and pana chart" },
  { href: "/starline", label: "Starline results" },
  { href: "/jackpot", label: "Jackpot board" },
  { href: "/rates", label: "Game rates" },
  { href: "/winners", label: "Winners" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList([{ name: SITE_NAME, path: "/" }, { name: "Site map", path: PATH }])) }}
      />
      <SiteHeader />

      <div className="border-b border-border/70 bg-brand-cream">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-4xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-brand-brown">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-brand-ink">Site map</span>
        </nav>
      </div>

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Index</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Site map</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            Every page of MAHADEV777 in one place. Market result pages are listed on the{" "}
            <Link href="/markets" className="font-semibold text-brand-gold hover:underline">
              market board
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-ink">Results and charts</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {CORE.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="flex items-center justify-between rounded-lg border border-border/80 bg-card px-3 py-2.5 text-sm font-semibold hover:text-brand-brown">
                  {link.label}
                  <ArrowRight className="size-4 text-brand-gold" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-ink">Guides and site pages</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {ALL_SEO_PAGES.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="flex items-center justify-between rounded-lg border border-border/80 bg-card px-3 py-2.5 text-sm font-semibold hover:text-brand-brown">
                  {link.label}
                  <ArrowRight className="size-4 text-brand-gold" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
