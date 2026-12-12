import type { Metadata } from "next";
import { Clock3, ShieldCheck, Trophy } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { jackpotRate, timeRange } from "@/lib/matka";
import { getDashboard } from "@/lib/matka-data";
import { OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const dynamic = "force-dynamic";

const TITLE = "Jackpot Result & Rate Today – Hourly Sessions";
const DESCRIPTION =
  "MAHADEV777 jackpot board: the current jackpot rate, all hourly session timings and the declared result for every jackpot slot today.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/jackpot" },
  openGraph: {
    type: "website",
    url: "/jackpot",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 jackpot board" }],
  },
};

export default async function JackpotPage() {
  const data = await getDashboard();
  const jackpot = data.markets.find((market) => market.is_jackpot);
  const sessions = jackpot?.schedules ?? [];
  const rate = jackpotRate(data.rates);
  const declared = sessions.filter((session) => Boolean(session.result));
  const latest = declared[declared.length - 1];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader active="/jackpot" />
      <PageSchema name="Jackpot board" path="/jackpot" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Featured board</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Jackpot result today</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            The jackpot board runs {sessions.length} sessions a day. {declared.length} sessions are
            declared and the latest one is{" "}
            {latest ? `${latest.session_label} (${latest.result})` : "still awaited"}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-brown to-brand-deep p-6 text-brand-cream shadow-premium">
            <Trophy className="absolute right-4 top-4 size-12 text-brand-gold/20" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">Jackpot rate</p>
            <p className="mt-5 font-display text-3xl font-bold tabular-nums">{rate ? `₹${rate}` : "—"}</p>
            <p className="mt-1 text-xs text-brand-cream/65">per ₹1 unit</p>
          </article>
          <article className="relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-brown to-brand-deep p-6 text-brand-cream shadow-premium">
            <Clock3 className="absolute right-4 top-4 size-12 text-brand-gold/20" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">Session timings</p>
            <p className="mt-5 font-display text-xl font-bold">
              {jackpot ? timeRange(jackpot.open_time, jackpot.close_time) : "—"}
            </p>
            <p className="mt-1 text-xs text-brand-cream/65">{jackpot?.game_days ?? "All days"}</p>
          </article>
          <article className="relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-brown to-brand-deep p-6 text-brand-cream shadow-premium">
            <ShieldCheck className="absolute right-4 top-4 size-12 text-brand-gold/20" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">Latest session</p>
            <p className="mt-5 font-display text-xl font-bold">{latest?.session_label ?? "Awaited"}</p>
            <p className="mt-1 text-xs text-brand-cream/65">{latest?.result ?? "No result yet"}</p>
          </article>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {sessions.map((session) => (
            <div key={session.id} className="rounded-xl border border-border/80 bg-card px-3 py-3 text-center shadow-premium">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {session.session_label}
              </p>
              <p className={`mt-2 font-display text-base font-bold ${session.result ? "text-brand-brown" : "text-muted-foreground/50"}`}>
                {session.result ?? "—"}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">How to read the jackpot board</h2>
          <p>
            Each jackpot session has a fixed time. The board shows the declared result right after the
            session. A dash means the session has not been played yet.
          </p>
          <p>
            The jackpot rate is the payout for one unit. Rates come from the official rate feed and can
            change without notice.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
