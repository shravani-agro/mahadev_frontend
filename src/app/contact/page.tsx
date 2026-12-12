import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, PhoneCall } from "lucide-react";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, SITE_URL, contentPageSchema } from "@/lib/seo";

const PATH = "/contact";
const TITLE = "Contact MAHADEV777 Support";
const DESCRIPTION =
  "Reach the MAHADEV777 support team by phone or WhatsApp for help with a result, a chart, the market board or the app download. Hours and reply time.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["mahadev777 contact", "mahadev777 support", "matka result help"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Contact MAHADEV777" }],
  },
};

const FAQ = [
  {
    question: "When is support open?",
    answer: "Support answers from 9 AM to 11 PM IST, all seven days, including market holidays.",
  },
  {
    question: "What should I include in a message?",
    answer:
      "Send the market name, the date of the result and the number you see. That is enough to check the record. Do not send a payment detail or a bank number.",
  },
  {
    question: "Can support place a booking for me?",
    answer:
      "No. MAHADEV777 takes no booking, stake or payment. Support only helps with the results, the charts and the app.",
  },
];

export default function ContactPage() {
  return (
    <ContentPage
      eyebrow="Contact"
      title="Contact the MAHADEV777 team"
      intro="A real phone line and a WhatsApp line. Use them for result checks, chart questions and app help."
      path={PATH}
      breadcrumb="Contact"
      active="/contact"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({ title: TITLE, description: DESCRIPTION, path: PATH, breadcrumbName: "Contact", faq: FAQ }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: TITLE,
            url: `${SITE_URL}${PATH}`,
            mainEntity: {
              "@type": "Organization",
              name: SITE_NAME,
              url: `${SITE_URL}/`,
              telephone: "+91-81431-75017",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-81431-75017",
                contactType: "customer support",
                areaServed: "IN",
                availableLanguage: ["en", "hi"],
              },
            },
          }),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Support details</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href="tel:+918143175017"
          className="lift gold-hairline rounded-xl border border-border/80 bg-card p-4 hover:text-brand-brown"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
            <PhoneCall className="size-4 text-brand-gold" aria-hidden="true" /> Call
          </span>
          <span className="mt-2 block font-display text-lg font-bold text-brand-ink">+91 81431 75017</span>
          <span className="mt-1 block text-xs text-muted-foreground">9 AM to 11 PM IST, all days</span>
        </a>
        <a
          href="https://wa.me/918143175017?text=Hello%20MAHADEV777%2C%20I%20need%20help."
          target="_blank"
          rel="noreferrer"
          className="lift gold-hairline rounded-xl border border-border/80 bg-card p-4 hover:text-brand-brown"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
            <MessageCircle className="size-4 text-brand-gold" aria-hidden="true" /> WhatsApp
          </span>
          <span className="mt-2 block font-display text-lg font-bold text-brand-ink">+91 81431 75017</span>
          <span className="mt-1 block text-xs text-muted-foreground">Fastest reply for a result check</span>
        </a>
      </div>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What support can help with</h2>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>A result that looks wrong or missing on the board.</li>
        <li>A market page that does not load.</li>
        <li>The app download, install or update.</li>
        <li>The jodi chart, the pana chart or the rate table.</li>
      </ul>
      <p>
        Support cannot place a booking, hold a stake or pay a prize, because this site does none of those
        things. See the{" "}
        <Link href="/disclaimer" className="font-semibold text-brand-brown hover:underline">
          disclaimer
        </Link>
        .
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Email</h2>
      <p className="flex items-center gap-2">
        <Mail className="size-4 text-brand-gold" aria-hidden="true" />
        <span>Write to support@mahadev777.net for a written record of a result question.</span>
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Frequently asked questions</h2>
      <dl className="space-y-4">
        {FAQ.map((item) => (
          <div key={item.question} className="rounded-xl border border-border/80 bg-card p-4">
            <dt className="font-semibold text-brand-ink">
              <h3>{item.question}</h3>
            </dt>
            <dd className="mt-1.5 text-sm leading-6">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </ContentPage>
  );
}
