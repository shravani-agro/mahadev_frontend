import Link from "next/link";
import { Download, Flame, PhoneCall } from "lucide-react";

import { APP_DOWNLOAD_URL } from "@/lib/seo";
import { TrackedDownloadLink } from "@/components/TrackedDownloadLink";

export const MAIN_NAV = [
  { label: "Markets", href: "/markets" },
  { label: "Charts", href: "/charts" },
  { label: "Starline", href: "/starline" },
  { label: "Jackpot", href: "/jackpot" },
  { label: "Rates", href: "/rates" },
  { label: "Winners", href: "/winners" },
  { label: "FAQs", href: "/faq" },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-gold/20 bg-brand-deep text-brand-cream shadow-premium">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex shrink-0 items-center gap-2.5" aria-label="MAHADEV777 home">
          <span className="grid size-10 place-items-center rounded-lg border border-brand-gold/40 bg-brand-gold/10 text-brand-gold">
            <Flame className="size-6" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-base font-bold tracking-[0.04em] text-brand-cream sm:text-lg">
              MAHADEV<span className="text-brand-gold">777</span>
            </span>
            <span className="mt-1 block text-[9px] font-semibold tracking-[0.18em] text-brand-gold/70">
              LIVE MATKA RESULTS
            </span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden min-w-0 items-center gap-4 lg:flex xl:gap-6">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "page" : undefined}
              className={`whitespace-nowrap text-[13px] font-medium transition-colors hover:text-brand-gold xl:text-sm ${
                active === item.href ? "text-brand-gold" : "text-brand-cream/75"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a
            href="tel:+918143175017"
            className="inline-flex h-9 items-center gap-2 rounded-md bg-brand-gold px-4 text-sm font-bold text-brand-deep hover:bg-brand-gold/90"
          >
            <PhoneCall className="size-4" aria-hidden="true" /> Call Now
          </a>
          <TrackedDownloadLink
            href={APP_DOWNLOAD_URL}
            source="header"
            className="btn-shine inline-flex h-9 items-center gap-2 rounded-md border border-brand-gold/60 bg-brand-gold/10 px-4 text-sm font-semibold text-brand-gold hover:bg-brand-gold/20"
          >
            <Download className="size-4" aria-hidden="true" /> Download App
          </TrackedDownloadLink>
        </div>
        <TrackedDownloadLink
          href={APP_DOWNLOAD_URL}
          source="header_mobile"
          className="inline-flex h-9 items-center gap-2 rounded-md bg-brand-gold px-3 text-xs font-bold text-brand-deep lg:hidden"
        >
          <Download className="size-4" aria-hidden="true" /> App
        </TrackedDownloadLink>
      </div>
      <nav
        aria-label="Section navigation"
        className="flex gap-5 overflow-x-auto border-t border-brand-gold/15 px-4 py-2.5 text-[12px] font-semibold text-brand-cream/75 lg:hidden"
      >
        {MAIN_NAV.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-brand-gold">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
