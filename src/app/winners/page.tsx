import type { Metadata } from "next";
import { Trophy } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { formatMoney } from "@/lib/matka";
import { getDashboard } from "@/lib/matka-data";
import { OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const dynamic = "force-dynamic";

const TITLE = "Starline Winners – Top Ten Leaderboard";
const DESCRIPTION =
  "The top ten starline winners on MAHADEV777, ranked by the winning amount. See the player, the game, the digit and the prize for the latest declared sessions.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/winners" },
  openGraph: {
    type: "website",
    url: "/winners",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 winners leaderboard" }],
  },
};

export default async function WinnersPage() {
  const data = await getDashboard();
  const winners = data.winners.slice(0, 10);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader active="/winners" />
      <PageSchema name="Winners" path="/winners" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Leaderboard</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Winners today</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            Top starline winners for the latest results, ranked by the winning amount.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-premium">
          <div className="flex items-center gap-2 border-b border-border bg-gradient-to-r from-brand-brown to-brand-deep px-4 py-3 text-brand-cream sm:px-5">
            <Trophy className="size-4 text-brand-gold" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-wide">Top ten</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-muted/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Rank</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Player</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Game</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Digit</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Won</th>
                </tr>
              </thead>
              <tbody>
                {winners.map((winner) => (
                  <tr key={`${winner.rank}-${winner.username}`} className="border-t border-border/60">
                    <td className="px-4 py-3 font-bold tabular-nums text-brand-brown sm:px-5">{winner.rank}</td>
                    <td className="px-4 py-3 font-semibold sm:px-5">{winner.name}</td>
                    <td className="px-4 py-3 text-muted-foreground sm:px-5">{winner.game}</td>
                    <td className="px-4 py-3 tabular-nums sm:px-5">{winner.digit}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-bold tabular-nums text-brand-brown sm:px-5">
                      {formatMoney(winner.total_won ?? winner.amount)}
                    </td>
                  </tr>
                ))}
                {winners.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted-foreground">
                      Winners appear here after the next starline result.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">About the leaderboard</h2>
          <p>
            The list shows the ten highest starline winners of the latest result. The leaderboard comes
            from the official winner feed and refreshes with the board.
          </p>
          <p>
            Player names come from the app profile. This page shows the list for information only.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
