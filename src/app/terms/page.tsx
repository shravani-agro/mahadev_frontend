import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/terms";
const TITLE = "Terms of Use";
const DESCRIPTION =
  "The MAHADEV777 terms of use: the site shows public results and charts only, it takes no stakes, the data may change, and you use the numbers at your own risk.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 terms of use" }],
  },
};

export default function TermsPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Terms of use"
      intro="The rules for reading this site and the limits of the information it shows."
      path={PATH}
      breadcrumb="Terms of use"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Terms of use",
              updatedAt: "2026-12-12",
            }),
          ),
        }}
      />

      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Last updated: 12 December 2026
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">1. What the site offers</h2>
      <p>
        MAHADEV777 shows public market results, charts, starline sessions, the jackpot board, winners and a
        rate table. Every page is free to read. No account is needed.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">2. No booking, no payment</h2>
      <p>
        The site does not run a market, take a stake, hold a deposit or pay a prize. It has no booking form
        and no wallet. A booking is placed and paid in an operator app, and that operator is responsible for
        it. MAHADEV777 is not a party to that booking.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">3. Accuracy</h2>
      <p>
        The numbers come from a live feed and are shown as they arrive. A feed can lag, repeat a value or
        send a wrong one. The record can be corrected after a check, so a number on a page may change. Do
        not treat one screen as final proof of a result.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">4. Your use</h2>
      <p>
        Use the site for your own reading. Do not copy the whole site, scrape it at speed, resell the data
        or frame it on another site. Do not try to break the site or the feed.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">5. Local law</h2>
      <p>
        Rules for matka play differ by state and by country. You must know and follow the law where you
        live. If play is not allowed where you are, use this site for the record only.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">6. Age</h2>
      <p>The site is for adults. Do not use it if you are under 18.</p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">7. Risk</h2>
      <p>
        A result is random. No chart, pattern or record can predict the next number. Any loss from a
        booking belongs to the player and the operator. MAHADEV777 is not responsible for it.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">8. Change and contact</h2>
      <p>
        These terms can change. The date at the top shows the last edit. For a question, use the{" "}
        <Link href="/contact" className="font-semibold text-brand-brown hover:underline">
          contact page
        </Link>
        . Also read the{" "}
        <Link href="/disclaimer" className="font-semibold text-brand-brown hover:underline">
          disclaimer
        </Link>{" "}
        and the{" "}
        <Link href="/privacy-policy" className="font-semibold text-brand-brown hover:underline">
          privacy policy
        </Link>
        .
      </p>
    </ContentPage>
  );
}
