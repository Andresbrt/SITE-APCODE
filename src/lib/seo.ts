import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Service } from "@/content/types";

type Opts = { title: string; description: string; path: string; noindex?: boolean };

/** Metadatos por página con canonical y Open Graph. */
export function pageMetadata({ title, description, path, noindex }: Opts): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "es_CO", url: path, siteName: siteConfig.name, title: `${title} | ${siteConfig.name}`, description },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

const orgId = () => `${siteConfig.url}/#organization`;

export function organizationJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  const { city, country } = siteConfig.location;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId(),
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.shortDescription,
        ...(siteConfig.logo && { logo: `${siteConfig.url}${siteConfig.logo}` }),
        ...(siteConfig.contactEmail && { email: siteConfig.contactEmail }),
        ...(sameAs.length && { sameAs }),
        ...((city || country) && {
          address: { "@type": "PostalAddress", ...(city && { addressLocality: city }), ...(country && { addressCountry: country }) },
        }),
      },
      { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: siteConfig.name, inLanguage: "es", publisher: { "@id": orgId() } },
    ],
  };
}

export function serviceJsonLd(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.seoDescription,
    url: `${siteConfig.url}/servicios/${s.slug}`,
    provider: { "@id": orgId() },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${siteConfig.url}${it.path}` })),
  };
}
