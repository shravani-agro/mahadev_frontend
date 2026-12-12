import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GUIDE_PAGES } from "@/lib/seo-pages";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/", label: "Live dashboard" },
  { href: "/markets", label: "All markets" },
  { href: "/charts", label: "Jodi and pana chart" },
  { href: "/starline", label: "Starline results" },
  { href: "/rates", label: "Game rates" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="gold-glow bg-brand-deep py-16 text-brand-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">404</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            This page is not on MAHADEV777
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            The result page may have moved. Open the live dashboard for today&apos;s number, or use one of
            the links below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold text-brand-ink">Popular pages</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="lift gold-hairline rounded-lg border border-border/80 bg-card px-3 py-2.5 text-sm font-semibold text-card-foreground hover:text-brand-brown"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <h2 className="mt-10 font-display text-2xl font-semibold text-brand-ink">Guides</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {GUIDE_PAGES.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="lift gold-hairline rounded-lg border border-border/80 bg-card px-3 py-2.5 text-sm font-semibold text-card-foreground hover:text-brand-brown"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
