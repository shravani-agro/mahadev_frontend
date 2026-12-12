import { useEffect, useState, type MouseEventHandler } from "react";
import { Download, Moon, ShieldCheck, Smartphone, Sparkles, Sun, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";

// App screenshots served from /public/images.
const darkThemeImg = "/images/dark-theme.jpeg";
const lightThemeImg = "/images/light-theme.jpeg";

interface AppThemeShowcaseProps {
  appDownloadUrl: string;
  onDownload: MouseEventHandler<HTMLAnchorElement>;
  appNotice?: string;
}

export function AppThemeShowcase({
  appDownloadUrl,
  onDownload,
  appNotice,
}: AppThemeShowcaseProps) {
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setMode((prev) => (prev === "dark" ? "light" : "dark"));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const isDark = mode === "dark";

  return (
    <section
      id="app-preview"
      className="relative overflow-hidden border-y border-brand-gold/25 bg-gradient-to-b from-brand-deep via-[#2d1b11] to-brand-deep py-14 text-brand-cream sm:py-16"
    >
      {/* Subtle gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/10 blur-[110px] lg:left-[72%]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-8">
        {/* Left copy + interactive controls */}
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-gold/35 bg-brand-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Dual-Theme Mobile App
          </p>

          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-brand-cream sm:text-4xl lg:text-[2.6rem]">
            Switch Effortlessly Between{" "}
            <span className="gold-text-shine bg-gradient-to-r from-brand-gold via-amber-200 to-brand-gold bg-clip-text text-transparent">
              Dark &amp; Light Mode
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-brand-cream/75 sm:text-base">
            Experience MAHADEV777 in rich midnight gold or crisp ivory daylight. Every market board,
            instant UPI wallet, Starline slot, and live game adapts cleanly to your style — day or
            night.
          </p>

          {/* Interactive Dark / Light switcher */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Preview mobile app theme"
              className="inline-flex rounded-xl border border-brand-gold/30 bg-brand-deep/80 p-1 shadow-premium"
            >
              <button
                type="button"
                onClick={() => {
                  setMode("dark");
                  setPaused(true);
                }}
                aria-pressed={isDark}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
                  isDark
                    ? "bg-gradient-to-r from-brand-gold to-amber-300 text-brand-deep shadow-gold"
                    : "text-brand-cream/70 hover:text-brand-cream"
                }`}
              >
                <Moon className="size-3.5" aria-hidden="true" />
                Dark Theme
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("light");
                  setPaused(true);
                }}
                aria-pressed={!isDark}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
                  !isDark
                    ? "bg-gradient-to-r from-brand-gold to-amber-300 text-brand-deep shadow-gold"
                    : "text-brand-cream/70 hover:text-brand-cream"
                }`}
              >
                <Sun className="size-3.5" aria-hidden="true" />
                Light Theme
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-cream/15 bg-brand-cream/5 px-3 py-1.5 text-[11px] font-semibold text-brand-cream/75 transition hover:border-brand-gold/40 hover:text-brand-gold"
            >
              <span
                className={`size-1.5 rounded-full ${
                  paused ? "bg-amber-400" : "live-dot bg-emerald-400"
                }`}
                aria-hidden="true"
              />
              {paused ? "Resume Auto-Switch" : "Auto-Switching Live"}
            </button>
          </div>

          {/* Highlights */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-brand-gold/20 bg-brand-brown/45 p-3.5 backdrop-blur-sm">
              <Zap className="mb-2 size-4 text-brand-gold" aria-hidden="true" />
              <p className="text-xs font-bold text-brand-cream">Instant Results</p>
              <p className="mt-0.5 text-[11px] text-brand-cream/65">
                Main markets, Starline &amp; Jackpot live
              </p>
            </div>
            <div className="rounded-xl border border-brand-gold/20 bg-brand-brown/45 p-3.5 backdrop-blur-sm">
              <ShieldCheck className="mb-2 size-4 text-brand-gold" aria-hidden="true" />
              <p className="text-xs font-bold text-brand-cream">Fast Wallet &amp; UPI</p>
              <p className="mt-0.5 text-[11px] text-brand-cream/65">
                Quick deposit, passbook &amp; payouts
              </p>
            </div>
            <div className="rounded-xl border border-brand-gold/20 bg-brand-brown/45 p-3.5 backdrop-blur-sm">
              <Smartphone className="mb-2 size-4 text-brand-gold" aria-hidden="true" />
              <p className="text-xs font-bold text-brand-cream">Smooth Mini-Games</p>
              <p className="mt-0.5 text-[11px] text-brand-cream/65">
                Andar Bahar, Fun Target &amp; Spin Wheel
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="btn-shine h-11 bg-gradient-to-r from-brand-gold via-amber-300 to-brand-gold px-6 font-bold text-brand-deep shadow-gold hover:brightness-105"
            >
              <a href={appDownloadUrl || "#download"} onClick={onDownload}>
                <Download aria-hidden="true" /> Get MAHADEV777 App
              </a>
            </Button>
            <span className="text-xs font-medium text-brand-cream/65">
              Tap Dark or Light above to preview anytime
            </span>
          </div>
          {appNotice ? (
            <p className="mt-2.5 text-xs font-medium text-brand-gold/90" role="status">
              {appNotice}
            </p>
          ) : null}
        </div>

        {/* Right: Sleek animated mobile phone mockup */}
        <div
          className="flex flex-col items-center justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative">
            {/* Dynamic glow matching active theme */}
            <div
              aria-hidden="true"
              className={`absolute -inset-6 rounded-[48px] blur-2xl transition-all duration-700 ${
                isDark
                  ? "bg-gradient-to-tr from-brand-gold/25 via-amber-500/10 to-brand-gold/20"
                  : "bg-gradient-to-tr from-amber-200/35 via-brand-cream/25 to-brand-gold/30"
              }`}
            />

            {/* Side hardware buttons */}
            <span
              aria-hidden="true"
              className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-brand-gold/50"
            />
            <span
              aria-hidden="true"
              className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-brand-gold/50"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-brand-gold/50"
            />

            {/* Outer Phone Frame */}
            <div className="relative w-[256px] rounded-[42px] border-[3px] border-brand-gold/60 bg-gradient-to-b from-[#1a110c] via-[#0d0805] to-[#1a110c] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:w-[278px]">
              {/* Screen Bezel */}
              <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[32px] bg-[#120b07] ring-1 ring-white/10">
                {/* Floating mode indicator inside screen top */}
                <div className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-brand-gold/40 bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-gold shadow-md backdrop-blur-md">
                  {isDark ? (
                    <>
                      <Moon className="size-3" aria-hidden="true" /> Dark Mode
                    </>
                  ) : (
                    <>
                      <Sun className="size-3" aria-hidden="true" /> Light Mode
                    </>
                  )}
                </div>

                {/* Dark screenshot */}
                <img
                  src={darkThemeImg}
                  alt="MAHADEV777 mobile app Dark Theme preview showing live markets and wallet"
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover object-top transition-all duration-700 ease-in-out ${
                    isDark ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                  }`}
                />

                {/* Light screenshot */}
                <img
                  src={lightThemeImg}
                  alt="MAHADEV777 mobile app Light Theme preview showing live markets and wallet"
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover object-top transition-all duration-700 ease-in-out ${
                    !isDark ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Caption pill below mockup */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-brand-gold/25 bg-brand-brown/60 px-3.5 py-1.5 text-[11px] font-semibold text-brand-cream/85 backdrop-blur-sm">
            <span className="size-2 rounded-full bg-brand-gold" aria-hidden="true" />
            <span>
              Currently previewing:{" "}
              <strong className="text-brand-gold">
                {isDark ? "Dark Gold Theme" : "Crisp Light Theme"}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
