"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  CalendarDays,
  Download,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Crown,
  Flame,
  Headphones,
  LockKeyhole,
  Menu,
  MessageCircle,
  Moon,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { AppThemeShowcase } from "@/components/AppThemeShowcase";
import { Button } from "@/components/ui/button";
import { APP_DOWNLOAD_URL, faqItems, marketSlug } from "@/lib/seo";
import { trackMahadevDownload } from "@/lib/track-download";
import type { DashboardData } from "@/lib/matka";
import {
  callLink,
  displayRates,
  formatDate,
  formatMoney,
  formatTime,
  isNightMarket,
  isRedJodi,
  jackpotRate,
  marketStatus,
  splitResult,
  timeRange,
  uniqueMarketNames,
  whatsappLink,
  type Market,
  type MarketSession,
  type StatusTone,
} from "@/lib/matka";


type ChartView = "jodi" | "pana" | "history";
type MarketFilter = "all" | "day" | "night";

// Static file from /public. A plain <img> keeps the existing markup.
const MAHADEV_HERO = "/images/mahadev-hero.png";

const navigation = [
  { label: "Markets", href: "#markets" },
  { label: "Rates", href: "#rates" },
  { label: "Winners", href: "#winners" },
  { label: "Starline", href: "#starline" },
  { label: "Jackpot", href: "#jackpot" },
  { label: "Charts", href: "#charts" },
];

const featureCards: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Live Results", description: "Updated after every result", icon: Zap },
  { title: "All Markets", description: "Day, night and starline", icon: Users },
  { title: "Panel Charts", description: "Jodi and pana records", icon: BarChart3 },
  { title: "Official Rates", description: "Latest rate table", icon: Crown },
  { title: "Always Available", description: "Open all seven days", icon: Headphones },
  { title: "No Sign-up", description: "Read results without an account", icon: LockKeyhole },
];

const chartTabs: { id: ChartView; label: string }[] = [
  { id: "jodi", label: "Jodi Chart" },
  { id: "pana", label: "Pana Chart" },
  { id: "history", label: "Historical Records" },
];

function lastDeclaredSession(sessions: MarketSession[]): MarketSession | undefined {
  for (let index = sessions.length - 1; index >= 0; index -= 1) {
    const session = sessions[index];
    if (session?.result) return session;
  }
  return undefined;
}

const STATUS_CLASS: Record<StatusTone, string> = {
  open: "bg-emerald-100 text-emerald-800",
  closed: "bg-brand-gold/20 text-brand-brown",
  waiting: "bg-muted text-muted-foreground",
  holiday: "bg-rose-100 text-rose-700",
};

function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  centered?: boolean;
}) {
  const isLight = tone === "light";

  return (
    <div className={centered ? "mx-auto mb-8 max-w-2xl text-center" : "mb-8 max-w-2xl"}>
      <p
        className={`mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] ${isLight ? "text-brand-gold" : "text-brand-brown"}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-6 ${isLight ? "bg-brand-gold/60" : "bg-brand-brown/40"}`}
        />
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl ${isLight ? "text-brand-cream" : "text-brand-ink"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 text-sm leading-6 sm:text-base ${isLight ? "text-brand-cream/75" : "text-muted-foreground"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#home"
      className="inline-flex shrink-0 items-center gap-2.5"
      aria-label="MAHADEV777 home"
    >
      <span className="grid size-10 place-items-center rounded-lg border border-brand-gold/40 bg-brand-gold/10 text-brand-gold">
        <Flame className="size-6" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-base font-bold tracking-[0.04em] text-brand-cream sm:text-lg">
          MAHADEV<span className="text-brand-gold">777</span>
        </span>
        {!compact ? (
          <span className="mt-1 block text-[9px] font-semibold tracking-[0.18em] text-brand-gold/70">
            LIVE MATKA RESULTS
          </span>
        ) : null}
      </span>
    </a>
  );
}

function ResultChips({ market, tone = "dark" }: { market: Market; tone?: "dark" | "light" }) {
  const parts = splitResult(market.result);
  const hasResult = Boolean(market.result && /\d/.test(market.result));
  const isLight = tone === "light";

  if (!hasResult) {
    return (
      <p
        className={`text-xs font-medium ${isLight ? "text-brand-cream/55" : "text-muted-foreground"}`}
      >
        Result awaited
      </p>
    );
  }

  return (
    <div className="flex items-center gap-1.5 font-display text-sm font-bold tracking-wider">
      {parts.openPanna ? (
        <span className={isLight ? "text-brand-gold" : "text-brand-brown"}>{parts.openPanna}</span>
      ) : null}
      {parts.jodi ? (
        <>
          <span className={isLight ? "text-brand-cream/40" : "text-muted-foreground/60"}>-</span>
          <span
            className={
              isRedJodi(parts.jodi)
                ? "rounded bg-rose-500/15 px-1 text-rose-500"
                : isLight
                  ? "text-brand-cream"
                  : "text-brand-ink"
            }
          >
            {parts.jodi}
          </span>
        </>
      ) : null}
      {parts.closePanna ? (
        <>
          <span className={isLight ? "text-brand-cream/40" : "text-muted-foreground/60"}>-</span>
          <span className={isLight ? "text-brand-gold" : "text-brand-brown"}>
            {parts.closePanna}
          </span>
        </>
      ) : null}
    </div>
  );
}

export default function Dashboard({ initialData }: { initialData: DashboardData }) {
  // The server renders the page with fresh data, then the browser keeps it live
  // by polling our own /api/dashboard JSON route every 30 seconds.
  const [data, setData] = useState<DashboardData>(initialData);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const response = await fetch("/api/dashboard", { cache: "no-store" });
        if (!response.ok) return;
        const next = (await response.json()) as DashboardData;
        if (!cancelled) setData(next);
      } catch {
        // Keep the last good data.
      }
    };
    const timer = window.setInterval(() => void load(), 30_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [marketFilter, setMarketFilter] = useState<MarketFilter>("all");
  const [activeChart, setActiveChart] = useState<ChartView>("jodi");
  const [selectedDate, setSelectedDate] = useState(() => initialData.results[0]?.result_date ?? "");
  const [selectedMarket, setSelectedMarket] = useState("all");

  const regularMarkets = useMemo(
    () =>
      data.markets
        .filter((market) => !market.is_starline && !market.is_jackpot)
        .sort((a, b) => (a.sequence_number ?? 0) - (b.sequence_number ?? 0)),
    [data.markets],
  );
  const starline = useMemo(() => data.markets.find((market) => market.is_starline), [data.markets]);
  const jackpot = useMemo(() => data.markets.find((market) => market.is_jackpot), [data.markets]);

  const visibleMarkets = useMemo(
    () =>
      regularMarkets.filter((market) => {
        if (marketFilter === "all") return true;
        return marketFilter === "night" ? isNightMarket(market) : !isNightMarket(market);
      }),
    [marketFilter, regularMarkets],
  );

  const rates = useMemo(() => displayRates(data.rates), [data.rates]);
  const jackpotMultiplier = useMemo(() => jackpotRate(data.rates), [data.rates]);

  const chartRows = useMemo(
    () =>
      data.results.map((row) => ({
        ...row,
        ...splitResult(row.result),
      })),
    [data.results],
  );
  const marketNames = useMemo(() => uniqueMarketNames(data.results), [data.results]);
  const filteredChartRows = useMemo(
    () =>
      chartRows
        .filter((row) => activeChart === "history" || !row.is_starline)
        .filter((row) => !selectedDate || row.result_date === selectedDate)
        .filter((row) => selectedMarket === "all" || row.market_name === selectedMarket)
        .slice(0, 60),
    [activeChart, chartRows, selectedDate, selectedMarket],
  );

  const declaredToday = regularMarkets.filter((market) =>
    Boolean(market.result && /\d/.test(market.result)),
  ).length;
  const today = data.results[0]?.result_date ?? "";
  const whatsappNumber = data.settings?.admin_whatsapp_number ?? null;
  const callNumber = data.settings?.admin_call_us_number ?? whatsappNumber;
  const whatsappHref = whatsappLink(
    whatsappNumber,
    "Hello MAHADEV777, I need help with the market results.",
  );
  const callHref = callLink(callNumber);
  const appDownloadUrl = APP_DOWNLOAD_URL;
  const [appNotice, setAppNotice] = useState("");

  const handleDownload = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!appDownloadUrl) {
      event.preventDefault();
      setAppNotice("App download is currently unavailable. Please try again later.");
      return;
    }

    setAppNotice("");
    trackMahadevDownload("website");
  };

  const tickerItems = chartRows
    .filter((row) => Boolean(row.result && /\d/.test(row.result)))
    .slice(0, 14)
    .map((row, idx) => ({
      key: `${row.result_date}-${row.market_name}-${row.session_label ?? ""}-${idx}`,
      name: row.market_name.toUpperCase(),
      result: row.result ?? "",
    }));

  const updatedAt = new Date(data.fetchedAt).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
    hour12: true,
  });

  return (
    <main id="home" className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-brand-gold/20 bg-brand-deep text-brand-cream shadow-premium">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <nav
            aria-label="Main navigation"
            className="hidden min-w-0 items-center gap-4 lg:flex xl:gap-6"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] font-medium text-brand-cream/75 transition-colors hover:text-brand-gold xl:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Button
              asChild
              size="sm"
              className="h-9 bg-primary px-4 font-bold text-primary-foreground hover:bg-primary/90"
            >
              <a href={callHref}>
                <PhoneCall aria-hidden="true" /> Call Now
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="btn-shine h-9 border-brand-gold/60 bg-brand-gold/10 px-4 font-semibold text-brand-gold hover:bg-brand-gold/20 hover:text-brand-gold"
            >
              <a href={appDownloadUrl || "#download"} onClick={handleDownload}>
                <Download aria-hidden="true" /> Download App
              </a>
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="border-brand-gold/40 bg-transparent text-brand-cream hover:bg-brand-gold/10 hover:text-brand-gold lg:hidden"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            {mobileNavOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {mobileNavOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-brand-gold/15 bg-brand-deep px-4 py-3 lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 sm:grid-cols-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-brand-cream/80 hover:bg-brand-brown hover:text-brand-gold"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mx-auto mt-3 grid max-w-7xl grid-cols-3 gap-2">
              <Button asChild size="sm" className="font-bold">
                <a href={callHref}>
                  <PhoneCall aria-hidden="true" /> Call
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-brand-gold/40 text-brand-cream hover:bg-brand-gold/10 hover:text-brand-gold"
              >
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" /> WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                className="bg-brand-gold font-bold text-brand-deep hover:bg-brand-gold/90"
              >
                <a href={appDownloadUrl || "#download"} onClick={handleDownload}>
                  <Download aria-hidden="true" /> App
                </a>
              </Button>
            </div>
          </nav>
        ) : null}
      </header>

      {tickerItems.length > 0 ? (
        <div className="marquee relative overflow-hidden border-b border-brand-gold/20 bg-brand-deep/95">
          <span className="absolute left-0 top-0 z-10 flex h-full items-center gap-1.5 bg-brand-brown px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-gold">
            <span className="live-dot size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Live
          </span>
          <div className="marquee-track flex w-max items-center gap-7 py-2 pl-20 text-[11px] font-semibold uppercase tracking-wide">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center gap-7"
                aria-hidden={copy === 1 ? "true" : undefined}
              >
                {tickerItems.map((item) => (
                  <span
                    key={`${copy}-${item.key}`}
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    <span className="size-1 rounded-full bg-brand-gold/70" aria-hidden="true" />
                    <span className="text-brand-cream/60">{item.name}</span>
                    <span className="font-display tracking-wider text-brand-gold">
                      {item.result}
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-brand-deep md:min-h-[600px] md:items-center">
        <img
          src={MAHADEV_HERO}
          alt="Lord Mahadev meditating before the Himalayan sunrise, the MAHADEV777 matka result banner"
          width={1792}
          height={1008}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-deep/95 via-brand-deep/75 to-brand-deep/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-deep/80 via-transparent to-brand-deep/5 md:from-transparent" />
        <div className="absolute inset-0 -z-10 bg-brand-deep/40 md:hidden" />
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          {[
            { left: "58%", top: "18%", delay: "0s" },
            { left: "72%", top: "34%", delay: "1.4s" },
            { left: "64%", top: "62%", delay: "2.6s" },
            { left: "84%", top: "70%", delay: "3.4s" },
          ].map((spark) => (
            <span
              key={`${spark.left}-${spark.top}`}
              className="sparkle absolute size-1.5 rounded-full bg-brand-gold/80"
              style={{ left: spark.left, top: spark.top, animationDelay: spark.delay }}
            />
          ))}
        </div>
        <div className="mx-auto flex w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6 md:items-center md:py-20 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-brand-deep/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-gold backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Live market updates
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] text-brand-cream drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-6xl md:text-7xl">
              MAHADEV
              <span className="gold-text-shine bg-gradient-to-br from-brand-gold via-amber-200 to-brand-gold bg-clip-text text-transparent">
                777
              </span>
            </h1>
            <div className="mt-6 h-px w-24 bg-gradient-to-r from-brand-gold via-brand-gold/50 to-transparent" />
            <p className="mt-5 max-w-xl font-sans text-xl font-semibold leading-relaxed text-brand-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-2xl">
              विश्व का पहला भरोसेमंद मटका गेम
            </p>
            <p className="mt-3 max-w-lg text-sm leading-6 text-brand-cream/75 sm:text-base">
              Live market results, jodi and pana charts, starline sessions and the official game
              rates — all in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="btn-shine h-12 bg-gradient-to-r from-brand-gold via-amber-300 to-brand-gold px-5 font-bold text-brand-deep shadow-gold hover:brightness-105"
              >
                <a
                  href={appDownloadUrl || "#download"}
                  onClick={handleDownload}
                  download
                >
                  <Download aria-hidden="true" />
                  Download App
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-brand-gold/50 bg-brand-deep/40 px-5 font-bold text-brand-cream backdrop-blur-sm hover:bg-brand-gold/15 hover:text-brand-gold"
              >
                <a href={callHref}>
                  <PhoneCall aria-hidden="true" /> Call Now
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-brand-cream/40 bg-brand-deep/40 px-5 font-bold text-brand-cream backdrop-blur-sm hover:bg-brand-cream/10 hover:text-brand-gold"
              >
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" /> WhatsApp
                </a>
              </Button>
            </div>
            {appNotice ? (
              <p className="mt-3 text-xs font-medium text-brand-gold/90" role="status">
                {appNotice}
              </p>
            ) : null}
            <div className="mt-7 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-brand-cream/80">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-cream/15 bg-brand-cream/5 px-3 py-1.5 backdrop-blur-sm">
                <ShieldCheck className="size-3.5 text-brand-gold" aria-hidden="true" />
                {regularMarkets.length} markets
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-cream/15 bg-brand-cream/5 px-3 py-1.5 backdrop-blur-sm">
                <Trophy className="size-3.5 text-brand-gold" aria-hidden="true" />
                {declaredToday} results declared
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-cream/15 bg-brand-cream/5 px-3 py-1.5 backdrop-blur-sm">
                <Clock3 className="size-3.5 text-brand-gold" aria-hidden="true" />
                Updated {updatedAt} IST
              </span>
            </div>
          </div>
        </div>
        <a
          href="#app-preview"
          className="absolute bottom-5 right-5 hidden items-center gap-2 text-xs font-medium text-brand-cream/60 transition-colors hover:text-brand-gold sm:flex"
        >
          Preview app &amp; dashboard <ChevronRight className="size-4" aria-hidden="true" />
        </a>
      </section>

      <AppThemeShowcase
        appDownloadUrl={appDownloadUrl}
        onDownload={handleDownload}
        appNotice={appNotice}
      />

      <section id="features" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="sr-only">Why players use MAHADEV777 for live matka results</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="card-rise gold-hairline lift rounded-xl border border-border/80 bg-card p-4 shadow-premium"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <span className="mb-3 grid size-10 place-items-center rounded-lg bg-gradient-to-br from-brand-gold/25 to-brand-gold/5 text-brand-brown ring-1 ring-brand-gold/25">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-bold leading-snug text-card-foreground">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="winners" className="dot-texture bg-brand-paper py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Today’s top 10"
              title="Winners leaderboard"
              description="Top starline winners for the latest results, ranked by the winning amount."
            />
            <span className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-3 py-1.5 text-xs font-semibold text-brand-brown">
              <Trophy className="size-4 text-brand-gold" aria-hidden="true" /> Live winners
            </span>
          </div>
          <div
            className="gold-hairline grid gap-x-10 overflow-hidden rounded-2xl border border-border/80 bg-card p-3 shadow-premium sm:grid-cols-2 sm:p-5"
            aria-label="Top ten winners"
          >
            {data.winners.slice(0, 10).map((winner) => (
              <div
                key={`${winner.rank}-${winner.username}`}
                className="flex min-w-0 items-center gap-3 rounded-lg border-b border-border/60 px-2 py-3 transition-colors last:border-0 hover:bg-accent/40 sm:even:border-b-0"
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold tabular-nums ${winner.rank === 1
                    ? "bg-gradient-to-br from-brand-gold to-amber-200 text-brand-deep shadow-gold"
                    : winner.rank === 2
                      ? "bg-gradient-to-br from-slate-300 to-slate-100 text-brand-deep"
                      : winner.rank === 3
                        ? "bg-gradient-to-br from-amber-600/70 to-amber-400 text-brand-deep"
                        : "bg-muted text-muted-foreground"
                    }`}
                >
                  {winner.rank}
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-brand-gold/25 bg-gradient-to-br from-brand-gold/15 to-transparent font-display text-sm font-bold text-brand-brown">
                  {winner.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-card-foreground">
                    {winner.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {winner.game} · digit {winner.digit}
                  </p>
                </div>
                <span className="whitespace-nowrap rounded-md bg-accent/60 px-2 py-1 text-sm font-bold tabular-nums text-brand-brown">
                  {formatMoney(winner.total_won ?? winner.amount)}
                </span>
              </div>
            ))}
            {data.winners.length === 0 ? (
              <p className="col-span-full px-2 py-10 text-center text-sm text-muted-foreground">
                Winners will appear here after the next starline result.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section id="rates" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Official table"
              title="Game rates"
              description="Current payout rates for every bet type, fetched live from the official rate feed."
            />
            <dl className="grid max-w-sm grid-cols-2 gap-3">
              <div className="rounded-xl border border-border/80 bg-card px-4 py-3 shadow-premium">
                <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  Minimum
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-brand-brown">
                  ₹{data.settings?.min_bet ?? 10}
                </dd>
              </div>
              <div className="rounded-xl border border-border/80 bg-card px-4 py-3 shadow-premium">
                <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  Maximum
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-brand-brown">
                  ₹{data.settings?.max_bet ?? 10000}
                </dd>
              </div>
            </dl>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-premium">
            <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-brand-brown to-brand-deep px-4 py-3 text-brand-cream sm:px-5">
              <span className="text-sm font-semibold tracking-wide">Category rates</span>
              <span className="rounded-full bg-brand-gold/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-brand-gold">
                ₹1 ka
              </span>
            </div>
            <div className="grid grid-cols-1 gap-x-6 px-3 py-2 sm:grid-cols-2 sm:px-4">
              {rates.map((row, index) => (
                <div
                  key={row.key}
                  className={`flex items-center justify-between gap-3 rounded-lg border-b border-border/60 px-2 py-2.5 transition-colors last:border-b-0 hover:bg-accent/40 ${index < 3 ? "bg-brand-gold/5" : ""
                    }`}
                >
                  <span className="text-sm font-semibold text-card-foreground">{row.name}</span>
                  <span className="shrink-0 rounded-md bg-accent/60 px-2 py-0.5 text-sm font-bold tabular-nums text-brand-brown">
                    ₹{row.value}
                  </span>
                </div>
              ))}
              {rates.length === 0 ? (
                <p className="col-span-full px-2 py-10 text-center text-sm text-muted-foreground">
                  Rates are loading. This table refreshes automatically.
                </p>
              ) : null}
            </div>
            <p className="border-t border-border px-4 py-3 text-xs leading-5 text-muted-foreground sm:px-5">
              Rates are set by the operator and can change without notice. Minimum bet ₹
              {data.settings?.min_bet ?? 10}.
            </p>
          </div>
        </div>
      </section>

      <section id="markets" className="border-y border-border/70 bg-brand-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Market board"
            title="Games dashboard"
            description="Live open and close times with the latest declared result for every market."
          />
          <div
            className="mb-5 flex gap-2 overflow-x-auto pb-2"
            role="group"
            aria-label="Filter market categories"
          >
            {(
              [
                ["all", "All markets"],
                ["day", "Day markets"],
                ["night", "Night markets"],
              ] as const
            ).map(([filter, label]) => (
              <Button
                key={filter}
                size="sm"
                variant={marketFilter === filter ? "default" : "outline"}
                aria-pressed={marketFilter === filter}
                onClick={() => setMarketFilter(filter)}
                className={`h-9 shrink-0 px-4 ${marketFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-accent"
                  }`}
              >
                {label}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {visibleMarkets.map((market) => {
              const status = marketStatus(market);
              const Icon = isNightMarket(market) ? Moon : Sun;
              return (
                <article
                  key={market.id}
                  className={`gold-hairline lift card-rise flex flex-col rounded-xl border bg-card p-4 shadow-premium ${status.tone === "open"
                    ? "border-emerald-300/70 ring-1 ring-emerald-200/50"
                    : "border-border/80"
                    }`}
                  style={{ animationDelay: "80ms" }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-brand-gold/25 to-brand-gold/5 text-brand-brown ring-1 ring-brand-gold/20">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${STATUS_CLASS[status.tone]}`}
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-current opacity-70"
                      />
                      {status.label}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold tracking-tight text-card-foreground">
                    <Link
                      href={`/result/${marketSlug(market.name)}`}
                      className="hover:text-brand-brown hover:underline"
                    >
                      {market.name}
                    </Link>
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock3 className="size-3.5" aria-hidden="true" />
                    {timeRange(market.open_time, market.close_time)}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-2.5 py-2 pt-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {market.result && /\d/.test(market.result) && today ? formatDate(today) : "Today"}
                    </span>
                    <ResultChips market={market} />
                  </div>
                </article>
              );
            })}
            {visibleMarkets.length === 0 ? (
              <p className="col-span-full rounded-lg border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
                No markets match this filter right now.
              </p>
            ) : null}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Results refresh automatically every 30 seconds. Open and close times follow the market
            schedule.
          </p>
        </div>
      </section>

      <section id="starline" className="bg-brand-deep py-14 text-brand-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Starline board"
                title="Starline games"
                description="Live starline sessions with the declared digit for each time slot."
                tone="light"
              />
              <div className="max-w-sm rounded-2xl border border-brand-gold/25 bg-brand-brown/50 p-4 text-xs text-brand-cream/70">
                <p className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-brand-cream">Sessions per day</span>
                  <span className="font-display text-base font-bold text-brand-gold">
                    {starline?.schedules.length ?? 0}
                  </span>
                </p>
                <p className="mt-2 flex items-center justify-between gap-3">
                  <span className="font-semibold text-brand-cream">Market timing</span>
                  <span className="tabular-nums">
                    {starline ? timeRange(starline.open_time, starline.close_time) : "—"}
                  </span>
                </p>
                <p className="mt-3 border-t border-brand-cream/10 pt-3 leading-5">
                  Each slot shows its digit right after the result time. The board refreshes every
                  30 seconds.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {(starline?.schedules ?? []).map((session) => (
                <article
                  key={session.id}
                  className={`card-rise rounded-xl border p-4 transition-colors ${session.result
                    ? "border-brand-gold/45 bg-brand-brown/80 shadow-gold"
                    : "border-brand-gold/15 bg-brand-brown/40"
                    }`}
                >
                  <span className="mb-3 grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-gold/25 to-transparent text-brand-gold ring-1 ring-brand-gold/20">
                    <Sparkles className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-bold leading-snug text-brand-cream">
                    {session.session_label}
                  </h3>
                  <p className="mt-2 text-xs text-brand-cream/65">
                    Result {formatTime(session.result_time)}
                  </p>
                  <p
                    className={`mt-3 font-display text-lg font-bold tracking-wider ${session.result ? "text-brand-gold" : "text-brand-cream/40"
                      }`}
                  >
                    {session.result ?? "Awaited"}
                  </p>
                </article>
              ))}
              {(starline?.schedules ?? []).length === 0 ? (
                <p className="col-span-full rounded-lg border border-brand-gold/20 bg-brand-brown/40 px-4 py-10 text-center text-sm text-brand-cream/65">
                  Starline sessions are not published yet. This board updates automatically.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section
        id="jackpot"
        className="gold-glow mx-auto max-w-7xl rounded-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionHeading
          eyebrow="Featured board"
          title="Jackpot information"
          description="Hourly jackpot sessions and the current jackpot rate."
          centered
        />
        <div className="grid gap-4 md:grid-cols-3">
          <article className="relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-brown to-brand-deep p-5 text-brand-cream shadow-premium sm:p-6">
            <div className="absolute right-4 top-4 text-brand-gold/20">
              <Trophy className="size-12" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">
              Jackpot rate
            </p>
            <p className="mt-5 font-display text-3xl font-bold tabular-nums">
              {jackpotMultiplier ? `₹${jackpotMultiplier}` : "—"}
            </p>
            <p className="mt-1 text-xs text-brand-cream/65">per ₹1 unit</p>
            <div className="mt-5 flex items-center gap-2 border-t border-brand-cream/15 pt-4 text-xs font-medium text-brand-cream/75">
              <ShieldCheck className="size-4 text-brand-gold" aria-hidden="true" /> Live rate feed
            </div>
          </article>
          <article className="relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-brown to-brand-deep p-5 text-brand-cream shadow-premium sm:p-6">
            <div className="absolute right-4 top-4 text-brand-gold/20">
              <Clock3 className="size-12" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">
              Session timings
            </p>
            <p className="mt-5 font-display text-xl font-bold">
              {jackpot ? timeRange(jackpot.open_time, jackpot.close_time) : "—"}
            </p>
            <p className="mt-1 text-xs text-brand-cream/65">{jackpot?.game_days ?? "All days"}</p>
            <div className="mt-5 flex items-center gap-2 border-t border-brand-cream/15 pt-4 text-xs font-medium text-brand-cream/75">
              <Clock3 className="size-4 text-brand-gold" aria-hidden="true" />{" "}
              {jackpot?.schedules.length ?? 0} sessions a day
            </div>
          </article>
          <article className="relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-brown to-brand-deep p-5 text-brand-cream shadow-premium sm:p-6">
            <div className="absolute right-4 top-4 text-brand-gold/20">
              <Sparkles className="size-12" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">
              Latest session
            </p>
            <p className="mt-5 font-display text-xl font-bold">
              {lastDeclaredSession(jackpot?.schedules ?? [])?.session_label ?? "Awaited"}
            </p>
            <p className="mt-1 text-xs text-brand-cream/65">
              {lastDeclaredSession(jackpot?.schedules ?? [])?.result ?? "No result yet"}
            </p>
            <div className="mt-5 flex items-center gap-2 border-t border-brand-cream/15 pt-4 text-xs font-medium text-brand-cream/75">
              <CheckCircle2 className="size-4 text-brand-gold" aria-hidden="true" /> Updates every
              session
            </div>
          </article>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {(jackpot?.schedules ?? []).map((session) => (
            <div
              key={session.id}
              className="rounded-xl border border-border/80 bg-card px-3 py-3 text-center shadow-premium transition-colors hover:border-brand-gold/40"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {session.session_label}
              </p>
              <p
                className={`mt-2 font-display text-base font-bold ${session.result ? "text-brand-brown" : "text-muted-foreground/50"
                  }`}
              >
                {session.result ?? "—"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="charts"
        className="gold-glow border-y border-brand-gold/20 bg-brand-brown py-14 text-brand-cream sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Chart room"
              title="Charts & historical records"
              description="Pick a date and market to read the live jodi and pana record."
              tone="light"
            />
            <div className="mb-8 flex flex-wrap gap-2">
              <label className="flex w-fit items-center gap-2 rounded-md border border-brand-cream/20 bg-brand-deep/60 px-3 py-2 text-xs font-semibold text-brand-cream/70">
                <CalendarDays className="size-4 text-brand-gold" aria-hidden="true" />
                <span>Date</span>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                  className="min-w-0 border-0 bg-transparent text-sm font-medium text-brand-cream outline-none [color-scheme:dark]"
                  aria-label="Filter chart records by date"
                />
              </label>
              <label className="flex w-fit items-center gap-2 rounded-md border border-brand-cream/20 bg-brand-deep/60 px-3 py-2 text-xs font-semibold text-brand-cream/70">
                <span>Market</span>
                <select
                  value={selectedMarket}
                  onChange={(event) => setSelectedMarket(event.target.value)}
                  className="max-w-[150px] border-0 bg-transparent text-sm font-medium text-brand-cream outline-none"
                  aria-label="Filter chart records by market"
                >
                  <option value="all" className="text-brand-ink">
                    All markets
                  </option>
                  {marketNames.map((name) => (
                    <option key={name} value={name} className="text-brand-ink">
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-brand-cream/15 bg-brand-deep/70 shadow-premium backdrop-blur-sm">
            <div className="flex flex-col gap-3 border-b border-brand-cream/15 p-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div
                className="flex gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Chart types"
              >
                {chartTabs.map((tab) => (
                  <Button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeChart === tab.id}
                    size="sm"
                    onClick={() => setActiveChart(tab.id)}
                    className={`h-9 shrink-0 px-3 ${activeChart === tab.id
                      ? "bg-brand-gold text-brand-deep hover:bg-brand-gold/90"
                      : "border border-brand-cream/25 bg-transparent text-brand-cream hover:bg-brand-cream/10"
                      }`}
                  >
                    {tab.label}
                  </Button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-brand-cream/65">
                <BarChart3 className="size-4 text-brand-gold" aria-hidden="true" />
                {filteredChartRows.length} records
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="sticky top-0 z-10 bg-brand-deep/95 text-[11px] uppercase tracking-[0.12em] text-brand-cream/55 backdrop-blur">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                      Date
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                      Market
                    </th>
                    {activeChart !== "jodi" ? (
                      <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                        Open panna
                      </th>
                    ) : null}
                    {activeChart !== "pana" ? (
                      <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                        Jodi
                      </th>
                    ) : null}
                    {activeChart !== "jodi" ? (
                      <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                        Close panna
                      </th>
                    ) : null}
                    {activeChart === "history" ? (
                      <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                        Full result
                      </th>
                    ) : null}
                  </tr>
                </thead>
                <tbody>
                  {filteredChartRows.map((row, index) => (
                    <tr
                      key={`${row.result_date}-${row.market_name}-${row.session_label ?? ""}-${index}`}
                      className="border-t border-brand-cream/10 transition-colors hover:bg-brand-cream/5"
                    >
                      <td className="whitespace-nowrap px-4 py-4 tabular-nums text-brand-cream/65 sm:px-5">
                        {formatDate(row.result_date)}
                      </td>
                      <th scope="row" className="px-4 py-4 font-semibold text-brand-cream sm:px-5">
                        {row.market_name}
                        {row.session_label ? (
                          <span className="ml-2 rounded bg-brand-gold/15 px-1.5 py-0.5 text-[10px] font-medium text-brand-gold">
                            {row.session_label}
                          </span>
                        ) : null}
                      </th>
                      {activeChart !== "jodi" ? (
                        <td className="px-4 py-4 font-display font-bold tracking-wider text-brand-gold sm:px-5">
                          {row.openPanna || "—"}
                        </td>
                      ) : null}
                      {activeChart !== "pana" ? (
                        <td className="px-4 py-4 sm:px-5">
                          <span
                            className={`inline-flex min-w-9 justify-center rounded px-1.5 py-0.5 font-display text-sm font-bold tracking-wider ${isRedJodi(row.jodi)
                              ? "bg-rose-500/20 text-rose-300"
                              : "text-brand-cream"
                              }`}
                          >
                            {row.jodi || "—"}
                          </span>
                        </td>
                      ) : null}
                      {activeChart !== "jodi" ? (
                        <td className="px-4 py-4 font-display font-bold tracking-wider text-brand-gold sm:px-5">
                          {row.closePanna || "—"}
                        </td>
                      ) : null}
                      {activeChart === "history" ? (
                        <td className="whitespace-nowrap px-4 py-4 tabular-nums text-brand-cream/75 sm:px-5">
                          {row.result || "—"}
                        </td>
                      ) : null}
                    </tr>
                  ))}
                  {filteredChartRows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={activeChart === "jodi" ? 3 : activeChart === "pana" ? 4 : 6}
                        className="px-5 py-10 text-center text-sm text-brand-cream/60"
                      >
                        No records for this date and market. Choose another date or clear the
                        filter.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-2 border-t border-brand-cream/15 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs text-brand-cream/55">
                Red jodi marks double and cut numbers. Records come from the live result feed.
              </p>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSelectedDate("");
                  setSelectedMarket("all");
                }}
                className="h-8 w-fit px-2 text-xs font-semibold text-brand-gold hover:bg-brand-cream/10"
              >
                <RotateCcw aria-hidden="true" /> Clear filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-brand-paper py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <article>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-brown">
              About the dashboard
            </p>
            <h2 className="font-display text-2xl font-semibold text-brand-ink sm:text-3xl">
              MAHADEV777 market boards
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                MAHADEV777 shows live results for {regularMarkets.length} day and night markets, the
                starline session board, hourly jackpot sessions, jodi and pana charts, and the
                current game rates. Every section reads from the same result feed, so the board
                stays in step with the declared results.
              </p>
              <p>
                This page is an information dashboard. It does not collect stakes, take deposits, or
                pay out winnings. Results refresh on their own every 30 seconds, and the chart room
                keeps the daily record for every market.
              </p>
            </div>
          </article>
          <div id="faq">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-brown">
              Quick answers
            </p>
            <h2 className="font-display text-2xl font-semibold text-brand-ink sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {faqItems(Boolean(appDownloadUrl)).map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-brand-ink marker:hidden">
                    {faq.question}
                    <ChevronRight
                      className="size-4 shrink-0 text-brand-brown transition-transform group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-2xl pr-8 text-sm leading-6 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="gold-glow bg-brand-deep text-brand-cream">
        <div className="gold-rule" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
          <div>
            <BrandMark />
            <p className="mt-3 max-w-lg text-xs leading-5 text-brand-cream/60">
              Live market results, charts, and rates. Information only — no betting, deposits, or
              payouts on this page.
            </p>
          </div>
          <div id="download" className="flex scroll-mt-28 flex-col gap-3 md:items-end">
            <nav
              aria-label="Footer navigation"
              className="flex max-w-md flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-brand-cream/70"
            >
              {[
                { href: "/markets", label: "All markets" },
                { href: "/charts", label: "Charts" },
                { href: "/starline", label: "Starline" },
                { href: "/jackpot", label: "Jackpot" },
                { href: "/rates", label: "Rates" },
                { href: "/winners", label: "Winners" },
                { href: "/faq", label: "FAQs" },
                { href: "/about", label: "About" },
                { href: "/matka-result-time", label: "Result time table" },
                { href: "/jodi-chart-guide", label: "Jodi chart guide" },
                { href: "/starline-result-guide", label: "Starline guide" },
                { href: "/matka-booking", label: "Matka booking" },
                { href: "/matka-play", label: "Matka play" },
                { href: "/satta-matka-app", label: "Satta Matka app" },
                { href: "/kalyan-matka-app", label: "Kalyan Matka app" },
                { href: "/matka-booking-app", label: "Booking app" },
                { href: "/how-to-read-matka-result", label: "How to read a result" },
                { href: "/matka-game", label: "Matka game" },
                { href: "/satta-matka", label: "Satta Matka" },
                { href: "/matka-app-review", label: "App review" },
                { href: "/sara777", label: "Sara777" },
                { href: "/site-map", label: "Site map" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-brand-gold">
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href={appDownloadUrl || "#download"}
              onClick={handleDownload}
              className="inline-flex w-fit items-center gap-2 rounded-md border border-brand-gold/40 px-3 py-2 text-xs font-semibold text-brand-gold hover:bg-brand-gold/10"
            >
              <Download className="size-4" aria-hidden="true" />
              Download App
            </a>
            {appNotice ? (
              <p className="text-xs font-medium text-brand-gold/90" role="status">
                {appNotice}
              </p>
            ) : null}
          </div>
        </div>
        <div className="border-t border-brand-cream/10 px-4 py-4 text-center text-[11px] text-brand-cream/45">
          <nav aria-label="Policy links" className="mb-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
            {[
              { href: "/contact", label: "Contact" },
              { href: "/privacy-policy", label: "Privacy policy" },
              { href: "/terms", label: "Terms of use" },
              { href: "/disclaimer", label: "Disclaimer" },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-brand-gold">
                {link.label}
              </Link>
            ))}
          </nav>
          © {new Date().getFullYear()} MAHADEV777 · Results are updated live · Information only
        </div>
      </footer>
    </main>
  );
}
