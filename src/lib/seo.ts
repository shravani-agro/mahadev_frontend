// Single source of truth for search engine metadata, sharing data with the page
// and the JSON-LD block so the two never drift apart.

export const SITE_URL = (
  (import.meta.env["VITE_SITE_URL"] as string | undefined) ?? "https://mahadev777.net"
).replace(/\/$/, "");

export const APP_DOWNLOAD_URL =
  (import.meta.env["VITE_APP_DOWNLOAD_URL"] as string | undefined) ?? "https://github.com/shravani-agro/mahadev_frontend/releases/latest/download/mahadev.apk";

export const SITE_NAME = "MAHADEV777";

export const SITE_TITLE = "MAHADEV777 | Live Matka Result, Jodi Pana Chart & Game Rates";

export const SITE_DESCRIPTION =
  "MAHADEV777 shows live matka results for Kalyan, Milan Day, Milan Night, Rajdhani Day, Sridevi and every active market. Check the jodi chart, pana chart, starline sessions, jackpot board and today's game rates.";

export const SITE_KEYWORDS = [
  "mahadev777",
  "mahadev 777",
  "matka result",
  "live matka result",
  "kalyan result",
  "kalyan matka",
  "milan day result",
  "milan night result",
  "rajdhani day result",
  "sridevi result",
  "jodi chart",
  "pana chart",
  "matka chart",
  "starline result",
  "jackpot result",
  "matka game rates",
  "satta matka",
].join(", ");

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
export const OG_IMAGE_ALT = "MAHADEV777 live matka result dashboard with jodi and pana charts";

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqItems(appConfigured: boolean): FaqItem[] {
  return [
    {
      question: "Where do the results come from?",
      answer:
        "Every result, rate and winner entry is read live from the official result feed. The page refreshes the data every 30 seconds.",
    },
    {
      question: "Which markets are covered?",
      answer:
        "All active regular markets such as Kalyan, Milan Day, Milan Night, Rajdhani Day, Madhur Day and Sridevi, plus the starline sessions and the hourly jackpot board.",
    },
    {
      question: "What is the jodi and pana chart?",
      answer:
        "The jodi chart shows the two digit open and close number for each market. The pana chart shows the three digit open and close panels. Red jodi marks double and cut numbers.",
    },
    {
      question: "Can I bet, deposit money or withdraw a prize here?",
      answer:
        "No. This dashboard only shows results, charts and rates. It has no betting, deposit, payment or payout feature.",
    },
    {
      question: "How do I get the app?",
      answer: appConfigured
        ? "Tap any Download App button. The app file downloads straight to your phone."
        : "Use a Download App button. The app file will be published there soon.",
    },
    {
      question: "How do I contact support?",
      answer: "Use the Call Now button or the WhatsApp button to reach support.",
    },
  ];
}

interface StructuredDataOptions {
  markets: string[];
  faq: FaqItem[];
  updatedAt?: string;
}

export function structuredData({ markets, faq, updatedAt }: StructuredDataOptions) {
  const pageUrl = `${SITE_URL}/`;
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: pageUrl,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/favicon-512.png`,
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: pageUrl,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE,
          width: Number(OG_IMAGE_WIDTH),
          height: Number(OG_IMAGE_HEIGHT),
        },
        ...(updatedAt ? { dateModified: updatedAt } : {}),
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#markets`,
        name: "Live matka markets on MAHADEV777",
        numberOfItems: markets.length,
        itemListElement: markets.map((name, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${name} result`,
          url: `${pageUrl}#markets`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
