// The guide and policy pages of the site. The sitemap, the footer and the
// related links block all read this one list, so a new page never gets lost.

export interface SeoPageLink {
  href: string;
  label: string;
  description: string;
}

export const GUIDE_PAGES: SeoPageLink[] = [
  {
    href: "/matka-result-time",
    label: "Matka result time table",
    description: "Open and close time for every market, and when the result is declared.",
  },
  {
    href: "/jodi-chart-guide",
    label: "Jodi chart guide",
    description: "How to read the jodi chart, including the red jodi for double and cut numbers.",
  },
  {
    href: "/starline-result-guide",
    label: "Starline result guide",
    description: "How the Starline sessions work and where each result is declared.",
  },
  {
    href: "/matka-booking",
    label: "Matka booking guide",
    description: "How a booking is placed, what open panna, jodi and close panna mean, and where the result appears.",
  },
  {
    href: "/matka-play",
    label: "Matka play guide",
    description: "How matka play works in a day market and a night market, with timing and result flow.",
  },
  {
    href: "/satta-matka-app",
    label: "Satta Matka app",
    description: "The phone app for live results, jodi chart, pana chart and the jackpot board.",
  },
  {
    href: "/kalyan-matka-app",
    label: "Kalyan Matka app",
    description: "Live Kalyan result, Kalyan jodi chart and the Kalyan market timing on your phone.",
  },
  {
    href: "/matka-booking-app",
    label: "Matka booking app",
    description: "What the booking app shows, how to install it and how to check the result after play.",
  },
  {
    href: "/how-to-read-matka-result",
    label: "How to read a result",
    description: "Split any result into open panna, jodi and close panna with worked examples.",
  },
  {
    href: "/matka-game",
    label: "Matka game guide",
    description: "What the matka game is, the parts of a result, the common game types and the rates.",
  },
  {
    href: "/satta-matka",
    label: "Satta Matka guide",
    description: "What Satta Matka is, how a market declares its number and how to read it.",
  },
  {
    href: "/matka-app-review",
    label: "Matka app review",
    description: "Safety, features, alternatives and comparison for matka apps.",
  },
  {
    href: "/matka-game-history",
    label: "Matka game history",
    description: "History of matka, the draw and how to read historical number charts.",
  },
  {
    href: "/indian-number-games",
    label: "Indian number games",
    description: "How Indian number games like matka work, with probability basics.",
  },
  {
    href: "/sara777",
    label: "Sara777 information",
    description: "What Sara777 and dpsara777 mean and how the result feed reaches the dashboard.",
  },
  {
    href: "/matka-rates-guide",
    label: "Matka rates guide",
    description: "What matka game rates mean and how the multiples work.",
  },
  {
    href: "/android-matka-app",
    label: "Android matka app",
    description: "Download, install and safety checks for the MAHADEV777 Android app.",
  },
];

export const POLICY_PAGES: SeoPageLink[] = [
  {
    href: "/contact",
    label: "Contact",
    description: "Call or message the MAHADEV777 support team.",
  },
  {
    href: "/privacy-policy",
    label: "Privacy policy",
    description: "What data the site reads, what it stores and how long it keeps it.",
  },
  {
    href: "/terms",
    label: "Terms of use",
    description: "The rules for using MAHADEV777 and the limits of the information shown.",
  },
  {
    href: "/disclaimer",
    label: "Disclaimer",
    description: "The site shows results only. It takes no stakes and pays no winnings.",
  },
];

export const ALL_SEO_PAGES = [...GUIDE_PAGES, ...POLICY_PAGES];
