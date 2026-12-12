import { SITE_NAME, SITE_URL, breadcrumbList } from "@/lib/seo";

interface PageSchemaProps {
  /** Page name, for example "All markets". */
  name: string;
  /** Path of the page, for example "/markets". */
  path: string;
  description?: string;
}

/**
 * WebPage plus BreadcrumbList markup for a section page. It gives search
 * engines the page name, its place in the site and the parent page.
 */
export function PageSchema({ name, path, description }: PageSchemaProps) {
  const url = `${SITE_URL}${path}`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${name} | ${SITE_NAME}`,
        ...(description ? { description } : {}),
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      breadcrumbList([
        { name: SITE_NAME, path: "/" },
        { name, path },
      ]),
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
