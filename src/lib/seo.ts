import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Service } from "@/content/types";
import { safeExternalUrl } from "@/lib/validation";

/** URLs canónicas con barra final (coincide con trailingSlash en next.config.ts). */
export const canonicalPath = (p: string) => (p === "/" || p.endsWith("/") ? p : `${p}/`);

type Opts = { title: string; description: string; path: string; noindex?: boolean; image?: string };

/** Metadatos por página con canonical y Open Graph. */
export function pageMetadata({ title, description, path: rawPath, noindex, image }: Opts): Metadata {
  const path = canonicalPath(rawPath);
  const isHome = path === "/";
  const resolvedTitle = isHome ? `${siteConfig.name} | ${title}` : `${title} | ${siteConfig.name}`;
  const resolvedImage = image ?? (isHome ? undefined : "/opengraph-image");
  return {
    title: isHome ? { absolute: resolvedTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_CO",
      url: path,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
      ...(resolvedImage && {
        images: [{ url: resolvedImage, ...(resolvedImage === "/opengraph-image" ? { width: 1200, height: 630 } : {}), alt: resolvedTitle }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      ...(resolvedImage && { images: [{ url: resolvedImage, alt: resolvedTitle }] }),
    },
    robots: noindex || siteConfig.isPlaceholderUrl ? { index: false, follow: false } : { index: true, follow: true },
  };
}

const orgId = () => `${siteConfig.url}/#organization`;

export function organizationJsonLd() {
  const sameAs = Object.values(siteConfig.social)
    .map((url) => safeExternalUrl(url))
    .filter((url): url is string => Boolean(url));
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
    url: `${siteConfig.url}${canonicalPath(`/servicios/${s.slug}`)}`,
    provider: { "@id": orgId() },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${siteConfig.url}${canonicalPath(it.path)}` })),
  };
}
