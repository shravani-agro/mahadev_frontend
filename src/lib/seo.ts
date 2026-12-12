// Single source of truth for search engine metadata, sharing data with the page
// and the JSON-LD block so the two never drift apart.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VITE_SITE_URL ?? "https://mahadev777.net"
).replace(/\/$/, "");

export const APP_DOWNLOAD_URL =
  process.env.NEXT_PUBLIC_APP_DOWNLOAD_URL ??
  process.env.VITE_APP_DOWNLOAD_URL ??
  "https://github.com/shravani-agro/mahadev_frontend/releases/latest/download/mahadev.apk";

export const SITE_NAME = "MAHADEV777";

export const SITE_TITLE = "MAHADEV777 | Live Matka Result, Jodi Pana Chart & Game Rates";

export const SITE_DESCRIPTION =
  "MAHADEV777 shows live matka results for Kalyan, Milan Day, Milan Night, Rajdhani Day, Sridevi and every active market. Check the jodi chart, pana chart, starline sessions, jackpot board and today's game rates.";

export const SITE_KEYWORDS = [
  "mahadev777",
  "mahadev 777",
  "mahadev777 official",
  "mahadev777 website",
  "mahadev777 app",
  "mahadev777 online",
  "mahadev777 review",
  "mahadev777 download",
  "mahadev777 login",
  "mahadev777 contact",
  "mahadev777 information",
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
  "matka full game rate",
  "satta matka",
  "matka game",
  "matka booking",
  "matka play",
  "matka booking app",
  "kalyan matka app",
  "kalyan result play",
  "satta matka app",
  "matka result time",
  "matka result information",
  "matka chart information",
  "kalyan matka information",
  "satta king information",
  "indian number games",
  "online number games",
  "number guessing games",
  "probability games",
  "number statistics",
  "historical number charts",
  "android entertainment games",
  "free android games",
  "matka app safety",
  "matka website review",
  "matka app security",
  "matka game history",
  "number game statistics",
  "indian gaming apps",
  "online gaming information",
  "mobile gaming apps",
  "android gaming applications",
  "matka app review",
  "matka app alternatives",
  "matka app comparison",
  "matka android app",
  "sara777",
  "dpsara777",
  "dpsara777 official",
  "dpsara777 website",
  "dpsara777 app",
  "dpsara777 online",
  "dpsara777 review",
  "dpsara777 download",
  "dpsara777 login",
  "dpsara777 contact",
  "dpsara777 information",
  "laxmi matka",
  "spin wheel game",
  "chakri game",
  "andar bahar game",
  "funtarget game",
  "gk game",
  "sara games",
  "mahadev bookie game",
  "mahadev mumbaiwala game",
];

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
export const OG_IMAGE_ALT = "MAHADEV777 live matka result dashboard with jodi and pana charts";

/** Stable URL part for a market name, for example "Milan Night" -> "milan-night". */
export function marketSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function marketPageUrl(name: string): string {
  return `${SITE_URL}/result/${marketSlug(name)}`;
}

/** Short day label for the current date in India, for example "12 Dec". */
export function istDayLabel(date = new Date()): string {
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    timeZone: "Asia/Kolkata",
  });
}

export function marketTitle(name: string, dateLabel?: string): string {
  return dateLabel
    ? `${name} Result Today ${dateLabel} – Jodi Chart`
    : `${name} Result Today – Live Jodi & Pana Chart`;
}

export function marketDescription(name: string): string {
  return `Check the live ${name} matka result today on MAHADEV777: open panna, jodi and close panna, market open and close time, and the last 20 declared results for ${name}.`;
}

/** Questions under a market result page, also used for the FAQPage markup. */
export function marketFaq(name: string, openTime: string, closeTime: string): FaqItem[] {
  return [
    {
      question: `What time is the ${name} result?`,
      answer: `${name} opens at ${openTime} and closes at ${closeTime}. The result is declared a few minutes after the close. This page shows the live status, so you know if the number is out.`,
    },
    {
      question: `How do I read the ${name} jodi?`,
      answer: `The ${name} jodi is the middle two digits of the full result. If the result is 467-79-239, the open panna is 467, the jodi is 79 and the close panna is 239.`,
    },
    {
      question: `Where can I see old ${name} results?`,
      answer: `The last 20 declared ${name} results are in the table on this page, with the date, the open panna, the jodi and the close panna.`,
    },
    {
      question: `Does MAHADEV777 take a ${name} booking?`,
      answer: `No. This page shows the declared ${name} result and the record only. It takes no stake, deposit or payment.`,
    },
  ];
}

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
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-81431-75017",
          contactType: "customer support",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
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
          url: marketPageUrl(name),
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

/** Breadcrumb list for any page, ready for a JSON-LD script tag. */
export function breadcrumbList(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

interface ContentPageOptions {
  title: string;
  description: string;
  path: string;
  breadcrumbName: string;
  faq?: FaqItem[];
  updatedAt?: string;
}

/**
 * WebPage plus Breadcrumb and FAQ markup for the guide and policy pages, so
 * search engines can read the page name, its place in the site and its answers.
 */
export function contentPageSchema({
  title,
  description,
  path,
  breadcrumbName,
  faq,
  updatedAt,
}: ContentPageOptions) {
  const url = `${SITE_URL}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: `${title} | ${SITE_NAME}`,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: OG_IMAGE,
        width: Number(OG_IMAGE_WIDTH),
        height: Number(OG_IMAGE_HEIGHT),
      },
      ...(updatedAt ? { dateModified: updatedAt } : {}),
    },
    breadcrumbList([
      { name: SITE_NAME, path: "/" },
      { name: breadcrumbName, path },
    ]),
  ];

  if (faq && faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** WebPage, Breadcrumb and FAQ markup for a single market result page. */
export function marketPageSchema(
  name: string,
  { faq, updatedAt }: { faq?: FaqItem[]; updatedAt?: string } = {},
) {
  const url = marketPageUrl(name);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: marketTitle(name),
      description: marketDescription(name),
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: OG_IMAGE,
        width: Number(OG_IMAGE_WIDTH),
        height: Number(OG_IMAGE_HEIGHT),
      },
      ...(updatedAt ? { dateModified: updatedAt } : {}),
    },
    breadcrumbList([
      { name: SITE_NAME, path: "/" },
      { name: "All markets", path: "/markets" },
      { name: `${name} result`, path: `/result/${marketSlug(name)}` },
    ]),
  ];

  if (faq && faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** Breadcrumb trail for a single market page. */
export function marketBreadcrumb(name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "MAHADEV777", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: `${name} result`, item: marketPageUrl(name) },
    ],
  };
}
