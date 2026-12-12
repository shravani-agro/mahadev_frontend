import type { Metadata } from "next";
import { Sparkles } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { formatTime, timeRange } from "@/lib/matka";
import { getDashboard } from "@/lib/matka-data";
import { OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const dynamic = "force-dynamic";

const TITLE = "Starline Result Today – All Starline Sessions";
const DESCRIPTION =
  "Starline result today for every session. See the declared digit for each Starline time slot, the session timing and the latest winner board on MAHADEV777.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/starline" },
  openGraph: {
    type: "website",
    url: "/starline",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 starline result board" }],
  },
};

export default async function StarlinePage() {
  const data = await getDashboard();
  const starline = data.markets.find((market) => market.is_starline);
  const sessions = starline?.schedules ?? [];
  const declared = sessions.filter((session) => Boolean(session.result));
  const winners = data.winners.slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: TITLE,
    numberOfItems: sessions.length,
    itemListElement: sessions.map((session, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Starline ${session.session_label} result`,
      description: session.result ? `Result ${session.result}` : "Result awaited",
    })),
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader active="/starline" />
      <PageSchema name="Starline results" path="/starline" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Starline board</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Starline result today</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            {declared.length} of {sessions.length} Starline sessions declared. Market timing{" "}
            {starline ? timeRange(starline.open_time, starline.close_time) : "not published"}. The board
            refreshes from the live result feed.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {sessions.map((session) => (
            <article
              key={session.id}
              className={`rounded-xl border p-4 ${
                session.result ? "border-brand-gold/40 bg-brand-gold/5" : "border-border/80 bg-card"
              }`}
            >
              <span className="mb-3 grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-gold/25 to-transparent text-brand-brown ring-1 ring-brand-gold/20">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-bold leading-snug">{session.session_label}</h2>
              <p className="mt-2 text-xs text-muted-foreground">Result {formatTime(session.result_time)}</p>
              <p
                className={`mt-3 font-display text-lg font-bold tracking-wider ${
                  session.result ? "text-brand-brown" : "text-muted-foreground/50"
                }`}
              >
                {session.result ?? "Awaited"}
              </p>
            </article>
          ))}
          {sessions.length === 0 ? (
            <p className="col-span-full rounded-lg border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
              Starline sessions are not published yet. This board updates automatically.
            </p>
          ) : null}
        </div>

        {winners.length > 0 ? (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-brand-ink">Latest starline winners</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-premium">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead className="bg-muted/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Rank</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Player</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Game</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Digit</th>
                  </tr>
                </thead>
                <tbody>
                  {winners.map((winner) => (
                    <tr key={`${winner.rank}-${winner.username}`} className="border-t border-border/60">
                      <td className="px-4 py-3 font-bold tabular-nums text-brand-brown">{winner.rank}</td>
                      <td className="px-4 py-3 font-semibold">{winner.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{winner.game}</td>
                      <td className="px-4 py-3 tabular-nums">{winner.digit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">What is Starline?</h2>
          <p>
            Starline is the hourly side game. Each session has its own time slot and declares one digit.
            A session shows "Awaited" until its result time, then shows the digit.
          </p>
          <p>
            Starline is part of the same dashboard as the regular markets. No account, deposit or bet is
            needed to read the board.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
