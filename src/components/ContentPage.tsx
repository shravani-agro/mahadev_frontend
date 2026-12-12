import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GUIDE_PAGES } from "@/lib/seo-pages";

interface ContentPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  /** Canonical path, for example "/matka-booking". */
  path: string;
  /** Short name used in the visible breadcrumb. */
  breadcrumb: string;
  /** Path of the header link to mark as current. */
  active?: string;
  children: ReactNode;
}

/**
 * Shared shell for the guide and policy pages: breadcrumb, hero with one H1,
 * the article body, related guide links and the footer.
 */
export function ContentPage({ eyebrow, title, intro, path, breadcrumb, active, children }: ContentPageProps) {
  const related = GUIDE_PAGES.filter((page) => page.href !== path).slice(0, 4);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader active={active} />

      <div className="border-b border-border/70 bg-brand-cream">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-4xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-muted-foreground sm:px-6 lg:px-8"
        >
          <Link href="/" className="hover:text-brand-brown">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="font-semibold text-brand-ink">{breadcrumb}</span>
        </nav>
      </div>

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">{intro}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-sm leading-7 text-muted-foreground">{children}</div>

        <div className="mt-10 rounded-2xl border border-border/80 bg-card p-5 shadow-premium">
          <h2 className="font-display text-xl font-semibold text-brand-ink">Related pages</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {related.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="lift gold-hairline rounded-lg border border-border/80 bg-card px-3 py-2.5 text-sm font-semibold text-card-foreground hover:text-brand-brown"
              >
                {page.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          <Link href="/" className="font-semibold text-brand-brown hover:underline">
            Back to the live MAHADEV777 dashboard
          </Link>
        </p>
      </article>

      <SiteFooter />
    </main>
  );
}
