import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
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
  Play,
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

import { Button } from "@/components/ui/button";
import mahadevHero from "@/assets/mahadev-hero.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MAHADEV777.NET | Premium Game Dashboard" },
      {
        name: "description",
        content:
          "Explore MAHADEV777.NET's sample game boards, practice charts, demo leaderboard and free-to-play number wheel.",
      },
      { property: "og:title", content: "MAHADEV777.NET | Premium Game Dashboard" },
      {
        property: "og:description",
        content:
          "Explore sample game boards, practice charts, a demo leaderboard and a free-to-play number wheel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

type ChartView = "jodi" | "pana" | "history";
type MarketType = "day" | "night";

interface ChartEntry {
  date: string;
  market: string;
  result: string;
  category: string;
}

const navigation = [
  { label: "Markets", href: "#markets" },
  { label: "Game rates", href: "#rates" },
  { label: "Winners", href: "#winners" },
  { label: "Practice", href: "#practice" },
  { label: "Charts", href: "#charts" },
];

const featureCards: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "5 Star Rated", description: "A polished sample experience", icon: Star },
  { title: "Players’ Top Choice", description: "A familiar, easy-to-scan board", icon: Users },
  { title: "Fast Updates", description: "Demo results shown at a glance", icon: Zap },
  { title: "24/7 Live Help", description: "Support details ready to be added", icon: Headphones },
  { title: "VIP Care", description: "A thoughtful, premium experience", icon: Crown },
  { title: "Safe & Secure", description: "No sign-in or payment collection", icon: LockKeyhole },
];

const winners = [
  { name: "Aarav Mehta", market: "Sridevi", points: "12,480 pts" },
  { name: "Anaya Sharma", market: "Time Bazar", points: "10,950 pts" },
  { name: "Kabir Shah", market: "Madhur Day", points: "9,720 pts" },
  { name: "Diya Patel", market: "Rajdhani Day", points: "8,360 pts" },
  { name: "Reyansh Joshi", market: "Milan Day", points: "7,940 pts" },
  { name: "Myra Kapoor", market: "Kalyan", points: "7,510 pts" },
  { name: "Vivaan Rao", market: "Madhur Night", points: "6,880 pts" },
  { name: "Ishita Nair", market: "Rajdhani Night", points: "6,240 pts" },
  { name: "Arjun Desai", market: "Milan Night", points: "5,790 pts" },
  { name: "Sara Khan", market: "Kalyan Night", points: "5,320 pts" },
];

const rateRows = [
  { category: "Single Digit", sample: "9 practice pts / unit" },
  { category: "Jodi", sample: "90 practice pts / unit" },
  { category: "Single Pana", sample: "140 practice pts / unit" },
  { category: "Double Pana", sample: "280 practice pts / unit" },
  { category: "Triple Pana", sample: "700 practice pts / unit" },
  { category: "Half Sangam", sample: "900 practice pts / unit" },
  { category: "Full Sangam", sample: "2,500 practice pts / unit" },
  { category: "Red Bracket", sample: "90 practice pts / unit" },
  { category: "Jodi Panel", sample: "180 practice pts / unit" },
];

const markets: {
  name: string;
  type: MarketType;
  time: string;
  sample: string;
  icon: LucideIcon;
}[] = [
  { name: "Sridevi", type: "day", time: "11:30 AM – 12:30 PM", sample: "2 • 8 • 4", icon: Sun },
  { name: "Time Bazar", type: "day", time: "1:00 PM – 2:00 PM", sample: "6 • 1 • 9", icon: Clock3 },
  { name: "Madhur Day", type: "day", time: "1:30 PM – 2:30 PM", sample: "3 • 5 • 7", icon: Sun },
  { name: "Rajdhani Day", type: "day", time: "3:00 PM – 4:00 PM", sample: "4 • 0 • 8", icon: Sun },
  { name: "Milan Day", type: "day", time: "3:30 PM – 4:30 PM", sample: "7 • 2 • 5", icon: Sun },
  { name: "Kalyan", type: "day", time: "4:00 PM – 6:00 PM", sample: "1 • 6 • 3", icon: Sun },
  { name: "Madhur Night", type: "night", time: "8:30 PM – 9:30 PM", sample: "8 • 3 • 1", icon: Moon },
  { name: "Rajdhani Night", type: "night", time: "9:00 PM – 10:00 PM", sample: "5 • 9 • 2", icon: Moon },
  { name: "Milan Night", type: "night", time: "9:30 PM – 10:30 PM", sample: "0 • 4 • 6", icon: Moon },
  { name: "Kalyan Night", type: "night", time: "9:45 PM – 11:45 PM", sample: "9 • 1 • 7", icon: Moon },
];

const chartTabs: { id: ChartView; label: string }[] = [
  { id: "jodi", label: "Jodi Chart" },
  { id: "pana", label: "Pana Chart" },
  { id: "history", label: "Historical Records" },
];

const chartEntries: Record<ChartView, ChartEntry[]> = {
  jodi: [
    { date: "2026-12-10", market: "Sridevi", result: "28", category: "Jodi" },
    { date: "2026-12-10", market: "Time Bazar", result: "61", category: "Jodi" },
    { date: "2026-12-09", market: "Madhur Day", result: "35", category: "Jodi" },
    { date: "2026-12-09", market: "Kalyan", result: "16", category: "Jodi" },
  ],
  pana: [
    { date: "2026-12-10", market: "Rajdhani Day", result: "408", category: "Single Pana" },
    { date: "2026-12-10", market: "Milan Day", result: "725", category: "Double Pana" },
    { date: "2026-12-09", market: "Sridevi", result: "284", category: "Single Pana" },
    { date: "2026-12-09", market: "Madhur Night", result: "831", category: "Triple Pana" },
  ],
  history: [
    { date: "2026-12-10", market: "Sridevi", result: "28 • 284", category: "Jodi + Pana" },
    { date: "2026-12-10", market: "Rajdhani Day", result: "40 • 408", category: "Jodi + Pana" },
    { date: "2026-12-09", market: "Madhur Day", result: "35 • 357", category: "Jodi + Pana" },
    { date: "2026-12-09", market: "Kalyan Night", result: "91 • 917", category: "Jodi + Pana" },
  ],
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
      <p className={`mb-2 text-xs font-bold uppercase tracking-[0.14em] ${isLight ? "text-brand-gold" : "text-brand-brown"}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display text-3xl font-semibold leading-tight sm:text-4xl ${isLight ? "text-brand-cream" : "text-brand-ink"}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-3 text-sm leading-6 sm:text-base ${isLight ? "text-brand-cream/75" : "text-muted-foreground"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#home" className="inline-flex shrink-0 items-center gap-2.5" aria-label="MAHADEV777.NET home">
      <span className="grid size-10 place-items-center rounded-lg border border-brand-gold/40 bg-brand-gold/10 text-brand-gold">
        <Flame className="size-6" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-base font-bold tracking-[0.04em] text-brand-cream sm:text-lg">
          MAHADEV<span className="text-brand-gold">777</span>
        </span>
        {!compact ? <span className="mt-1 block text-[9px] font-semibold tracking-[0.16em] text-brand-cream/65">.NET • SAMPLE PLAY</span> : null}
      </span>
    </a>
  );
}

function HomePage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  const [marketFilter, setMarketFilter] = useState<"all" | MarketType>("all");
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelNumber, setWheelNumber] = useState(7);
  const [activeChart, setActiveChart] = useState<ChartView>("jodi");
  const [selectedDate, setSelectedDate] = useState("2026-12-10");

  useEffect(() => {
    if (!isSpinning) return;

    let turns = 0;
    const sampleNumber = Math.floor(Math.random() * 10);
    const timer = window.setInterval(() => {
      turns += 1;
      if (turns >= 20) {
        window.clearInterval(timer);
        setWheelNumber(sampleNumber);
        setIsSpinning(false);
        return;
      }
      setWheelNumber(Math.floor(Math.random() * 10));
    }, 70);

    return () => window.clearInterval(timer);
  }, [isSpinning]);

  const visibleMarkets = useMemo(
    () => markets.filter((market) => marketFilter === "all" || market.type === marketFilter),
    [marketFilter],
  );
  const filteredChartEntries = useMemo(
    () => chartEntries[activeChart].filter((entry) => !selectedDate || entry.date === selectedDate),
    [activeChart, selectedDate],
  );

  const showContactNotice = (channel: string) => {
    setContactMessage(`${channel} contact details are not configured in this sample preview.`);
  };

  return (
    <main id="home" className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-brand-gold/20 bg-brand-deep text-brand-cream shadow-premium">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-brand-cream/75 transition-colors hover:text-brand-gold">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Button size="sm" className="h-9 bg-primary px-4 font-bold text-primary-foreground hover:bg-primary/90" onClick={() => showContactNotice("Call") }>
              <PhoneCall aria-hidden="true" /> Call Now
            </Button>
            <Button size="sm" variant="outline" className="h-9 border-brand-gold/50 bg-transparent px-4 text-brand-cream hover:bg-brand-gold/10 hover:text-brand-gold" onClick={() => showContactNotice("WhatsApp") }>
              <MessageCircle aria-hidden="true" /> WhatsApp
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="border-brand-gold/40 bg-transparent text-brand-cream hover:bg-brand-gold/10 hover:text-brand-gold md:hidden"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            {mobileNavOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {mobileNavOpen ? (
          <nav aria-label="Mobile navigation" className="border-t border-brand-gold/15 bg-brand-deep px-4 py-3 md:hidden">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 sm:grid-cols-3">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMobileNavOpen(false)} className="rounded-md px-3 py-2.5 text-sm font-medium text-brand-cream/80 hover:bg-brand-brown hover:text-brand-gold">
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-brand-deep md:min-h-[600px] md:items-center">
        <img src={mahadevHero} alt="Lord Mahadev meditating before the Himalayan sunrise" className="absolute inset-0 -z-20 size-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-deep/95 via-brand-deep/75 to-brand-deep/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-deep/80 via-transparent to-brand-deep/5 md:from-transparent" />
        <div className="mx-auto flex w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6 md:items-center md:py-20 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-brand-deep/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-gold backdrop-blur-sm">
              <Sparkles className="size-3.5" aria-hidden="true" /> A premium sample-play dashboard
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.08] text-brand-cream sm:text-5xl md:text-6xl">
              MAHADEV<span className="text-brand-gold">777</span>
              <span className="mt-1 block text-lg font-semibold tracking-[0.08em] text-brand-cream/75 sm:text-xl">.NET</span>
            </h1>
            <p className="mt-5 max-w-xl font-sans text-xl font-semibold leading-relaxed text-brand-cream sm:text-2xl">
              विश्व का पहला भरोसेमंद मटका गेम
            </p>
            <p className="mt-3 max-w-lg text-sm leading-6 text-brand-cream/75 sm:text-base">
              Explore familiar market boards, sample charts and a free-to-play number wheel — all in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" className="h-12 bg-primary px-5 font-bold text-primary-foreground shadow-premium hover:bg-primary/90" onClick={() => showContactNotice("Call")}>
                <PhoneCall aria-hidden="true" /> Call Now
              </Button>
              <Button size="lg" variant="outline" className="h-12 border-brand-cream/50 bg-brand-deep/40 px-5 font-bold text-brand-cream backdrop-blur-sm hover:bg-brand-cream/10 hover:text-brand-gold" onClick={() => showContactNotice("WhatsApp")}>
                <MessageCircle aria-hidden="true" /> WhatsApp
              </Button>
            </div>
            {contactMessage ? <p className="mt-3 text-xs text-brand-cream/75" role="status" aria-live="polite">{contactMessage}</p> : null}
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-brand-cream/60">
              <ShieldCheck className="size-4 text-brand-gold" aria-hidden="true" /> Sample data only · no cash play or payouts
            </p>
          </div>
        </div>
        <a href="#features" className="absolute bottom-5 right-5 hidden items-center gap-2 text-xs font-medium text-brand-cream/60 transition-colors hover:text-brand-gold sm:flex">
          Explore dashboard <ChevronRight className="size-4" aria-hidden="true" />
        </a>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {featureCards.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-lg border border-border bg-card p-4 shadow-premium">
                <span className="mb-3 grid size-9 place-items-center rounded-md bg-accent text-brand-brown">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="text-sm font-bold leading-snug text-card-foreground">{feature.title}</h2>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="winners" className="bg-brand-paper py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Today’s top 10"
              title="Demo leaderboard"
              description="Sample names and practice-point figures for display only. These are not real winners or cash prizes."
            />
            <span className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-3 py-1.5 text-xs font-semibold text-brand-brown">
              <Trophy className="size-4 text-brand-gold" aria-hidden="true" /> Sample figures
            </span>
          </div>
          <div className="grid gap-x-8 rounded-lg border border-border bg-card p-3 shadow-premium sm:grid-cols-2 sm:p-5" aria-label="Top ten demo leaderboard">
            {winners.map((winner, index) => (
              <div key={winner.name} className="flex min-w-0 items-center gap-3 border-b border-border/70 px-2 py-3 last:border-0 sm:even:border-b-0">
                <span className={`grid size-8 shrink-0 place-items-center rounded-md text-xs font-bold ${index < 3 ? "bg-primary/25 text-brand-brown" : "bg-muted text-muted-foreground"}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-card-foreground">{winner.name}</p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">{winner.market} · demo entry</p>
                </div>
                <span className="whitespace-nowrap text-sm font-bold tabular-nums text-brand-brown">{winner.points}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="rates" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Reference table"
            title="Game rates"
            description="All nine categories are shown as made-up practice-point examples. Points have no cash value and cannot be purchased or redeemed."
          />
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-premium">
            <div className="flex items-center justify-between border-b border-border bg-brand-brown px-4 py-3 text-brand-cream sm:px-5">
              <span className="text-sm font-semibold">Category rates</span>
              <span className="rounded-full bg-brand-gold/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-brand-gold">Demo only</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-left text-sm">
                <thead className="bg-muted text-xs uppercase tracking-wide text-muted-foreground">
                  <tr><th scope="col" className="px-4 py-3 font-semibold sm:px-5">Game category</th><th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Sample practice rate</th></tr>
                </thead>
                <tbody>
                  {rateRows.map((row) => (
                    <tr key={row.category} className="border-t border-border/70">
                      <th scope="row" className="px-4 py-3.5 font-semibold text-card-foreground sm:px-5">{row.category}</th>
                      <td className="px-4 py-3.5 text-right tabular-nums text-muted-foreground sm:px-5">{row.sample}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-border px-4 py-3 text-xs leading-5 text-muted-foreground sm:px-5">
              Illustrative points only. No stakes, deposits, cash prizes, or payouts are available.
            </p>
          </div>
        </div>
      </section>

      <section id="markets" className="border-y border-border/70 bg-brand-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Market board"
            title="Games dashboard"
            description="Browse sample market cards by day or night. Every displayed result is fictional demo content."
          />
          <div className="mb-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter market categories">
            {([
              ["all", "All markets"],
              ["day", "Day markets"],
              ["night", "Night markets"],
            ] as const).map(([filter, label]) => (
              <Button
                key={filter}
                size="sm"
                variant={marketFilter === filter ? "default" : "outline"}
                aria-pressed={marketFilter === filter}
                onClick={() => setMarketFilter(filter)}
                className={`h-9 shrink-0 px-4 ${marketFilter === filter ? "bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-accent"}`}
              >
                {label}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {visibleMarkets.map((market) => {
              const Icon = market.icon;
              return (
                <article key={market.name} className="rounded-lg border border-border bg-card p-4 shadow-premium transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-9 place-items-center rounded-md bg-accent text-brand-brown"><Icon className="size-5" aria-hidden="true" /></span>
                    <span className="rounded-full bg-muted px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{market.type} demo</span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-card-foreground">{market.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 className="size-3.5" aria-hidden="true" />{market.time}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Sample result</span>
                    <span className="font-display text-sm font-bold tracking-wider text-brand-brown">{market.sample}</span>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">The schedules and results above are invented examples, not current or live market information.</p>
        </div>
      </section>

      <section id="starline" className="bg-brand-deep py-14 text-brand-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
            <SectionHeading
              eyebrow="Starline board"
              title="Starline games"
              description="A compact sample schedule with clearly marked fictional results."
              tone="light"
            />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { name: "Sridevi Starline", time: "10:00 AM", result: "2 • 8 • 4" },
                { name: "Madhur Starline", time: "12:00 PM", result: "3 • 5 • 7" },
                { name: "Rajdhani Starline", time: "2:00 PM", result: "4 • 0 • 8" },
                { name: "Milan Starline", time: "4:00 PM", result: "7 • 2 • 5" },
              ].map((item) => (
                <article key={item.name} className="rounded-lg border border-brand-gold/20 bg-brand-brown/60 p-4">
                  <span className="mb-3 grid size-8 place-items-center rounded-md bg-brand-gold/15 text-brand-gold"><Sparkles className="size-4" aria-hidden="true" /></span>
                  <h3 className="text-sm font-bold leading-snug text-brand-cream">{item.name}</h3>
                  <p className="mt-2 text-xs text-brand-cream/65">{item.time} · sample</p>
                  <p className="mt-3 font-display text-sm font-bold tracking-wider text-brand-gold">{item.result}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="jackpots" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Featured boards"
          title="Jackpot information"
          description="Sample point totals are for this screen only — there are no prize pools or cash rewards."
          centered
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Grand Sample Board", value: "8,400", note: "demo points · sample only", icon: Trophy },
            { title: "Daily Practice Pool", value: "3,250", note: "demo points · sample only", icon: Sparkles },
            { title: "Lucky Number Board", value: "1,775", note: "demo points · sample only", icon: Flame },
          ].map((jackpot) => {
            const Icon = jackpot.icon;
            return (
              <article key={jackpot.title} className="relative overflow-hidden rounded-lg border border-brand-gold/30 bg-brand-brown p-5 text-brand-cream shadow-premium sm:p-6">
                <div className="absolute right-4 top-4 text-brand-gold/20"><Icon className="size-12" aria-hidden="true" /></div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">{jackpot.title}</p>
                <p className="mt-5 font-display text-3xl font-bold tabular-nums">{jackpot.value}</p>
                <p className="mt-1 text-xs text-brand-cream/65">{jackpot.note}</p>
                <div className="mt-5 flex items-center gap-2 border-t border-brand-cream/15 pt-4 text-xs font-medium text-brand-cream/75">
                  <CheckCircle2 className="size-4 text-brand-gold" aria-hidden="true" /> Not redeemable; no cash value
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="practice" className="border-y border-brand-gold/20 bg-brand-brown py-14 text-brand-cream sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Free to play"
              title="Try the number wheel"
              description="Spin for a random demo digit. No entry, wager, reward, or cash value — just a playful sample interaction."
              tone="light"
            />
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" disabled={isSpinning} onClick={() => setIsSpinning(true)} className="h-12 bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90">
                {isSpinning ? <RotateCcw className="animate-spin" aria-hidden="true" /> : <Play aria-hidden="true" />}
                {isSpinning ? "Spinning…" : "Spin demo wheel"}
              </Button>
              <span className="inline-flex items-center gap-2 text-xs text-brand-cream/65"><ShieldCheck className="size-4 text-brand-gold" aria-hidden="true" /> Practice only</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-lg border border-brand-gold/20 bg-brand-deep/60 px-5 py-8 shadow-premium sm:py-10">
            <div className="relative grid size-52 place-items-center rounded-full border-[9px] border-brand-gold/80 bg-brand-brown shadow-premium sm:size-60">
              <div className="absolute inset-3 rounded-full border border-dashed border-brand-gold/45" aria-hidden="true" />
              <span className={`font-display text-7xl font-bold tabular-nums text-brand-gold sm:text-8xl ${isSpinning ? "wheel-spinning" : ""}`} aria-live="polite" aria-label={`Demo number ${wheelNumber}`}>
                {wheelNumber}
              </span>
              <span className="absolute -top-3 grid size-7 place-items-center rounded-full border-2 border-brand-brown bg-brand-gold text-brand-deep"><Sparkles className="size-3.5" aria-hidden="true" /></span>
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-cream/65">Random demo digit · 0–9</p>
          </div>
        </div>
      </section>

      <section id="charts" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Chart room"
            title="Charts & historical records"
            description="Use the date filter to inspect fictional sample entries. Nothing here is live market data."
          />
          <label className="mb-8 flex w-fit items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs font-semibold text-muted-foreground shadow-premium">
            <CalendarDays className="size-4 text-brand-brown" aria-hidden="true" />
            <span>Date</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="min-w-0 border-0 bg-transparent text-sm font-medium text-foreground outline-none"
              aria-label="Filter sample chart records by date"
            />
          </label>
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-premium">
          <div className="flex flex-col gap-3 border-b border-border p-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Sample chart types">
              {chartTabs.map((tab) => (
                <Button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeChart === tab.id}
                  size="sm"
                  variant={activeChart === tab.id ? "default" : "outline"}
                  onClick={() => setActiveChart(tab.id)}
                  className={`h-9 shrink-0 px-3 ${activeChart === tab.id ? "bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-accent"}`}
                >
                  {tab.label}
                </Button>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-muted-foreground"><BarChart3 className="size-4 text-brand-brown" aria-hidden="true" /> Sample records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-muted text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Date</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Market</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Sample result</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Type</th>
                </tr>
              </thead>
              <tbody>
                {filteredChartEntries.length > 0 ? filteredChartEntries.map((entry) => (
                  <tr key={`${entry.date}-${entry.market}`} className="border-t border-border/70">
                    <td className="whitespace-nowrap px-4 py-4 tabular-nums text-muted-foreground sm:px-5">{entry.date}</td>
                    <th scope="row" className="px-4 py-4 font-semibold text-card-foreground sm:px-5">{entry.market}</th>
                    <td className="px-4 py-4 font-display font-bold tracking-wider text-brand-brown sm:px-5">{entry.result}</td>
                    <td className="px-4 py-4 text-muted-foreground sm:px-5">{entry.category}</td>
                  </tr>
                )) : (
                  <tr><td colSpan={4} className="px-5 py-10 text-center text-sm text-muted-foreground">No sample entries for this date. Choose another date or clear the filter.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-xs text-muted-foreground">Fictional sample records · not for betting or payout use</p>
            <Button size="sm" variant="ghost" onClick={() => setSelectedDate("")} className="h-8 w-fit px-2 text-xs font-semibold text-brand-brown hover:bg-accent">
              <RotateCcw aria-hidden="true" /> Clear date filter
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-brand-paper py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <article>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-brown">About the dashboard</p>
            <h2 className="font-display text-2xl font-semibold text-brand-ink sm:text-3xl">MAHADEV777.NET sample game boards</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              <p>MAHADEV777.NET brings familiar Indian market-board categories, sample result charts and a free-to-play number wheel together in one responsive dashboard. Browse day and night market examples, Starline cards, a demo leaderboard and historical sample records.</p>
              <p>Every name, schedule, result and point figure on this page is illustrative sample content. The number wheel is a simple practice demo; it does not collect stakes, offer cash prizes, or support deposits, withdrawals, or redemption.</p>
            </div>
          </article>
          <div id="faq">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-brown">Quick answers</p>
            <h2 className="font-display text-2xl font-semibold text-brand-ink sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {[
                { question: "Are the results and winners real?", answer: "No. All names, schedules, results and leaderboard figures shown here are made-up sample data for the page preview." },
                { question: "Can I bet, deposit money or withdraw a prize?", answer: "No. This homepage has no betting, deposit, payment, cash-payout or redemption features. Its points and wheel are for practice display only." },
                { question: "Is the number wheel free to try?", answer: "Yes. It generates a random digit in the browser without an entry fee, account or prize." },
                { question: "How do I contact support?", answer: "Call and WhatsApp buttons are shown, but contact details have not been configured in this sample preview." },
              ].map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-brand-ink marker:hidden">
                    {faq.question}
                    <ChevronRight className="size-4 shrink-0 text-brand-brown transition-transform group-open:rotate-90" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 max-w-2xl pr-8 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-brand-deep text-brand-cream">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
          <div>
            <BrandMark />
            <p className="mt-3 max-w-lg text-xs leading-5 text-brand-cream/60">A sample-only dashboard. All names, results and practice points are fictional and carry no cash value.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-brand-cream/70">
            <a href="#markets" className="hover:text-brand-gold">Markets</a>
            <a href="#rates" className="hover:text-brand-gold">Game rates</a>
            <a href="#charts" className="hover:text-brand-gold">Charts</a>
            <a href="#faq" className="hover:text-brand-gold">FAQs</a>
          </nav>
        </div>
        <div className="border-t border-brand-cream/10 px-4 py-4 text-center text-[11px] text-brand-cream/45">
          © 2026 MAHADEV777.NET · Sample experience only · No cash play or payouts
        </div>
      </footer>
    </main>
  );
}