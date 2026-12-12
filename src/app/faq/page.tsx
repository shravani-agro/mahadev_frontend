import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, faqItems } from "@/lib/seo";

const TITLE = "MAHADEV777 FAQ – Results, Charts and Rates";
const DESCRIPTION =
  "Answers about MAHADEV777: where the results come from, how the jodi and pana chart works, which markets are covered, the result timings and how to reach support.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/faq" },
  openGraph: {
    type: "website",
    url: "/faq",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 frequently asked questions" }],
  },
};

const EXTRA_QUESTIONS = [
  {
    question: "How often does the board refresh?",
    answer:
      "The home dashboard refreshes itself every 30 seconds. Market pages and chart pages read the same feed on each visit.",
  },
  {
    question: "What is a red jodi?",
    answer:
      "A red jodi marks a double number or a cut number, for example 11, 22, 05 or 50. The chart shows these in red.",
  },
  {
    question: "What is the difference between a day market and a night market?",
    answer:
      "A day market closes in the afternoon. A night market closes after 8 PM. Both declare one result a day.",
  },
  {
    question: "Can I read the result without an account?",
    answer: "Yes. Every result, chart and rate on this site is public. No sign-up is needed.",
  },
];

export default function FaqPage() {
  const questions = [...faqItems(Boolean(APP_DOWNLOAD_URL)), ...EXTRA_QUESTIONS];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader active="/faq" />
      <PageSchema name="Frequently asked questions" path="/faq" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Quick answers</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Frequently asked questions</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            Short answers about the results, the charts, the rates and the app.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="divide-y divide-border border-y border-border">
          {questions.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-brand-ink marker:hidden">
                <h2 className="text-base font-semibold">{item.question}</h2>
                <ChevronRight className="size-4 shrink-0 text-brand-brown transition-transform group-open:rotate-90" aria-hidden="true" />
              </summary>
              <p className="mt-3 max-w-3xl pr-8 text-sm leading-6 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border/80 bg-card p-5 text-sm leading-6 text-muted-foreground shadow-premium">
          <h2 className="font-display text-xl font-semibold text-brand-ink">Still need help?</h2>
          <p className="mt-2">
            Call <a href="tel:+918143175017" className="font-semibold text-brand-brown hover:underline">+91 81431 75017</a>{" "}
            or message us on WhatsApp. Support answers questions about results and the app.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
