// Types and pure helpers for the live matka dashboard data.

export type MarketType = "regular" | "starline" | "jackpot";

export interface MarketSession {
  id: number;
  session_label: string;
  result_time: string;
  result: string | null;
}

export interface Market {
  id: number;
  name: string;
  market_name: string;
  status: string;
  market_type: string;
  is_starline?: boolean;
  is_jackpot?: boolean;
  open_time: string | null;
  close_time: string | null;
  open_bid_time: string | null;
  close_bid_time: string | null;
  open_result_time: string | null;
  close_result_time: string | null;
  market_time: string | null;
  result: string | null;
  open_result: string | null;
  close_result: string | null;
  schedules: MarketSession[];
  holiday_status?: boolean;
  game_days?: string;
  sequence_number?: number;
}

export interface ResultRow {
  market_name: string;
  result_date: string;
  session_label: string | null;
  result: string | null;
  is_starline: boolean;
}

export interface Winner {
  rank: number;
  name: string;
  username: string;
  total_won: number;
  amount: number;
  total_bets: number;
  game: string;
  digit: string;
  time: string;
}

export interface SystemSettings {
  admin_whatsapp_number?: string | null;
  admin_call_us_number?: string | null;
  jackpot_enabled?: boolean | number | string | null;
  min_bet?: number | string | null;
  max_bet?: number | string | null;
}

export interface GameRate {
  bet_type: string;
  rate: string | number;
}

export interface DashboardData {
  markets: Market[];
  results: ResultRow[];
  winners: Winner[];
  settings: SystemSettings | null;
  rates: GameRate[];
  fetchedAt: string;
}

export const RATE_LABELS: Record<string, string> = {
  single_ank: "Single Digit",
  single_digit: "Single Digit",
  jodi: "Jodi Digit",
  single_patti: "Single Pana",
  single_pana: "Single Pana",
  double_patti: "Double Pana",
  double_pana: "Double Pana",
  triple_patti: "Triple Pana",
  triple_pana: "Triple Pana",
  red_bracket: "Red Brackets",
  half_sangam: "Half Sangam A",
  half_sangam_a: "Half Sangam A",
  half_sangam_b: "Half Sangam B",
  full_sangam: "Full Sangam Digits",
  panel_group: "Panel Group",
  spdptp: "SPDPTP",
  choice_panna_spdp: "Choice Panna / SPDP",
  sp_motor: "SP Motor",
  dp_motor: "DP Motor",
  odd_even: "Odd Even",
  two_digit_panels: "Two Digit Panels",
  group_jodi: "Group Jodi",
  digit_based_jodi: "Digit Based Jodi",
  three_single_digit: "Three Single Digits",
  jackpot: "Jackpot",
};

const RATE_ORDER = [
  "single_ank",
  "jodi",
  "single_patti",
  "double_patti",
  "triple_patti",
  "red_bracket",
  "half_sangam_a",
  "half_sangam_b",
  "full_sangam",
];

export interface DisplayRate {
  key: string;
  name: string;
  value: string;
}

export function displayRates(rates: GameRate[]): DisplayRate[] {
  const toNumber = (value: string | number) =>
    typeof value === "number" ? value : Number.parseFloat(value);
  const canonicalSet = new Set(RATE_ORDER);
  const filtered = rates.filter((rate) => canonicalSet.has(rate.bet_type));
  const source = filtered.length > 0 ? filtered : rates;

  const sorted = [...source].sort((a, b) => {
    const ai = RATE_ORDER.indexOf(a.bet_type);
    const bi = RATE_ORDER.indexOf(b.bet_type);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  const seen = new Set<string>();
  const list: DisplayRate[] = [];
  for (const rate of sorted) {
    const key = RATE_LABELS[rate.bet_type] ?? rate.bet_type;
    if (key === "Jackpot" || seen.has(key)) continue;
    const numeric = toNumber(rate.rate);
    if (!Number.isFinite(numeric)) continue;
    seen.add(key);
    list.push({ key: rate.bet_type, name: key, value: formatRate(numeric) });
  }
  return list;
}

export function jackpotRate(rates: GameRate[]): string | null {
  const found = rates.find((rate) => rate.bet_type === "jackpot");
  if (!found) return null;
  const numeric =
    typeof found.rate === "number" ? found.rate : Number.parseFloat(found.rate);
  return Number.isFinite(numeric) ? formatRate(numeric) : null;
}

function formatRate(value: number): string {
  return Number.isInteger(value)
    ? String(value)
    : value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

export function formatTime(value: string | null | undefined): string {
  if (!value) return "—";
  const parts = value.split(":");
  const hours = Number.parseInt(parts[0] ?? "", 10);
  const minutes = parts[1] ?? "00";
  if (!Number.isFinite(hours)) return value;
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${minutes} ${suffix}`;
}

export function timeRange(open: string | null, close: string | null): string {
  if (!open && !close) return "Timing not set";
  return `${formatTime(open)} – ${formatTime(close)}`;
}

export function isNightMarket(market: Market): boolean {
  const openHours = Number.parseInt((market.open_time ?? "").split(":")[0] ?? "", 10);
  const closeRaw = market.close_time ?? market.market_time ?? "";
  const closeHours = Number.parseInt(closeRaw.split(":")[0] ?? "", 10);
  if (Number.isFinite(openHours) && (openHours >= 18 || openHours < 4)) return true;
  if (Number.isFinite(closeHours) && (closeHours >= 20 || closeHours < 4)) return true;
  return /\bnight\b/i.test(market.name);
}

export type StatusTone = "open" | "closed" | "waiting" | "holiday";

export interface MarketStatus {
  label: string;
  tone: StatusTone;
}

export function marketStatus(market: Market): MarketStatus {
  if (market.holiday_status) return { label: "Holiday", tone: "holiday" };
  switch (market.status) {
    case "open":
      return { label: "Open", tone: "open" };
    case "result_declared":
      return { label: "Result declared", tone: "closed" };
    case "closed":
      return { label: "Closed", tone: "closed" };
    default:
      return { label: "Upcoming", tone: "waiting" };
  }
}

export interface ResultParts {
  openPanna: string;
  jodi: string;
  closePanna: string;
}

export function splitResult(result: string | null | undefined): ResultParts {
  const empty: ResultParts = { openPanna: "", jodi: "", closePanna: "" };
  if (!result) return empty;

  const rawParts = result.split("-").map((part) => part.trim());
  const isPanna = (s: string) => /^\d{3}$/.test(s);
  const cleanJodi = (s: string) => {
    if (!s || /^\*+$/.test(s)) return "";
    if (/^\d{1,2}$/.test(s) || /^\d\*$|^\*\d$/.test(s)) return s;
    return "";
  };

  if (rawParts.length >= 3) {
    const p0 = rawParts[0] ?? "";
    const p1 = rawParts[1] ?? "";
    const p2 = rawParts[2] ?? "";
    return {
      openPanna: isPanna(p0) ? p0 : "",
      jodi: cleanJodi(p1),
      closePanna: isPanna(p2) ? p2 : "",
    };
  }

  const parts = rawParts.filter((part) => /^\d+$/.test(part));
  if (parts.length === 0) return empty;

  if (parts.length === 2) {
    const first = parts[0] ?? "";
    const second = parts[1] ?? "";
    if (isPanna(first) && /^\d$/.test(second)) {
      return { openPanna: first, jodi: `${second}*`, closePanna: "" };
    }
    if (/^\d$/.test(first) && isPanna(second)) {
      return { openPanna: "", jodi: `*${first}`, closePanna: second };
    }
    if (isPanna(first) && isPanna(second)) {
      return { openPanna: first, jodi: "", closePanna: second };
    }
    if (isPanna(first) && /^\d{2}$/.test(second)) {
      return { openPanna: first, jodi: second, closePanna: "" };
    }
    if (/^\d{2}$/.test(first) && isPanna(second)) {
      return { openPanna: "", jodi: first, closePanna: second };
    }
    return { ...empty, jodi: `${first}${second}`.slice(0, 2) };
  }

  const single = parts[0] ?? "";
  if (isPanna(single)) return { openPanna: single, jodi: "", closePanna: "" };
  return { ...empty, jodi: cleanJodi(single) };
}

export function isRedJodi(jodi: string): boolean {
  if (!/^\d\d$/.test(jodi)) return false;
  const first = Number.parseInt(jodi[0] ?? "", 10);
  const second = Number.parseInt(jodi[1] ?? "", 10);
  return first === second || Math.abs(first - second) === 5;
}

export function formatMoney(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const parts = value.split("-");
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function whatsappLink(number: string | null | undefined, message: string): string {
  let digits = (number ?? "").replace(/[^0-9]/g, "");
  if (!digits) return "#download";
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function callLink(number: string | null | undefined): string {
  const digits = (number ?? "").replace(/[^0-9+]/g, "");
  return digits ? `tel:${digits}` : "#download";
}

export function uniqueMarketNames(rows: ResultRow[]): string[] {
  return [...new Set(rows.map((row) => row.market_name))].sort((a, b) => a.localeCompare(b));
}
