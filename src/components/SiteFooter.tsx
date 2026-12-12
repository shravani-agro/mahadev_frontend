import Link from "next/link";
import { Download, Flame } from "lucide-react";

import { APP_DOWNLOAD_URL, SITE_NAME, SITE_URL } from "@/lib/seo";
import { GUIDE_PAGES, POLICY_PAGES } from "@/lib/seo-pages";
import { TrackedDownloadLink } from "@/components/TrackedDownloadLink";

const SITEMAP_LINKS = [
  { label: "All markets", href: "/markets" },
  { label: "Jodi & pana chart", href: "/charts" },
  { label: "Starline result", href: "/starline" },
  { label: "Jackpot result", href: "/jackpot" },
  { label: "Game rates", href: "/rates" },
  { label: "Winners", href: "/winners" },
  { label: "FAQs", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Site map", href: "/site-map" },
];

export function SiteFooter() {
  return (
    <footer className="gold-glow bg-brand-deep text-brand-cream">
      <div className="gold-rule" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${SITE_NAME} home`}>
            <span className="grid size-10 place-items-center rounded-lg border border-brand-gold/40 bg-brand-gold/10 text-brand-gold">
              <Flame className="size-6" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="font-display text-base font-bold tracking-[0.04em]">
              MAHADEV<span className="text-brand-gold">777</span>
            </span>
          </Link>
          <p className="mt-3 max-w-lg text-xs leading-5 text-brand-cream/60">
            Live market results, charts and rates. Information only — no betting, deposits or payouts
            on this site.
          </p>
          <p className="mt-2 text-xs text-brand-cream/45">{SITE_URL.replace(/^https?:\/\//, "")}</p>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-medium text-brand-cream/70">
            {SITEMAP_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-brand-gold">
                {link.label}
              </Link>
            ))}
          </nav>
          <TrackedDownloadLink
            href={APP_DOWNLOAD_URL}
            source="footer"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-brand-gold/40 px-3 py-2 text-xs font-semibold text-brand-gold hover:bg-brand-gold/10"
          >
            <Download className="size-4" aria-hidden="true" /> Download App
          </TrackedDownloadLink>
        </div>
      </div>

      <div className="border-t border-brand-cream/10">
        <nav
          aria-label="Guides"
          className="mx-auto flex max-w-7xl flex-wrap gap-x-5 gap-y-2 px-4 py-4 text-xs text-brand-cream/60 sm:px-6 lg:px-8"
        >
          {GUIDE_PAGES.map((page) => (
            <Link key={page.href} href={page.href} className="hover:text-brand-gold">
              {page.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-brand-cream/10 px-4 py-4 text-center text-[11px] text-brand-cream/45">
        <nav aria-label="Policy links" className="mb-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
          {POLICY_PAGES.map((page) => (
            <Link key={page.href} href={page.href} className="hover:text-brand-gold">
              {page.label}
            </Link>
          ))}
        </nav>
        © {new Date().getFullYear()} {SITE_NAME} · Results are updated live · Information only
      </div>
    </footer>
  );
}
