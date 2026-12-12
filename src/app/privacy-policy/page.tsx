import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/privacy-policy";
const TITLE = "Privacy Policy";
const DESCRIPTION =
  "The MAHADEV777 privacy policy: what the site reads, which data the server keeps, how cookies are used, how long logs stay and how to ask for a deletion.";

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
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 privacy policy" }],
  },
};

export default function PrivacyPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Privacy policy"
      intro="What this site reads, what the server keeps and what you can ask us to delete."
      path={PATH}
      breadcrumb="Privacy policy"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Privacy policy",
              updatedAt: "2026-12-12",
            }),
          ),
        }}
      />

      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Last updated: 12 December 2026
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What this site is</h2>
      <p>
        MAHADEV777 is a public result and chart website. You can read every page without an account. The
        site has no login, no wallet, no payment page and no comment form.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Data the site reads</h2>
      <p>
        When you open a page, the server reads the public result feed and sends the page back. The server
        also receives the standard request data: the page you asked for, the time, the browser name and
        the IP address. This is normal web server behaviour and is used for security and for error checks.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Cookies and storage</h2>
      <p>
        The site sets no advertising cookie and no tracking cookie. The only storage in the browser may be
        a small local value that remembers a display choice, such as a dark or light view. Clear the
        browser data and it is gone. The host of the site may use a cookie for security and load
        balancing.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Third parties</h2>
      <p>
        The pages load fonts from Google Fonts. The app file is served from GitHub. Both services see a
        standard request. Links to WhatsApp or a phone number open an app on your device, and that app has
        its own privacy policy.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How long data stays</h2>
      <p>
        Server logs stay for a short time, usually 30 days, then they are removed. We keep no customer
        profile and no result history about you, because there is nothing to store. A WhatsApp message
        stays in the support chat only until the question is closed.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Children</h2>
      <p>
        The site is meant for adults. It is not directed at a person under 18, and we do not knowingly keep
        data about a child.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Your choices</h2>
      <p>
        You can block cookies in the browser, use a private window, or ask for a deletion of a support
        message. Write to support@mahadev777.net and say what you want removed.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Changes</h2>
      <p>
        If the policy changes, the date at the top of the page changes too. Read{" "}
        <Link href="/terms" className="font-semibold text-brand-brown hover:underline">
          the terms of use
        </Link>{" "}
        beside this page.
      </p>
    </ContentPage>
  );
}
