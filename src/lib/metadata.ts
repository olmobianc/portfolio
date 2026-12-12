import type { Metadata } from "next";
import { site } from "@/data/site";

/** Page metadata with consistent canonical and Open Graph fields. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description?: string;
  path: string;
}): Metadata {
  const desc = description ?? site.description;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: title ?? site.name,
      description: desc,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: title ?? site.name, description: desc },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}/images/olmo.jpg`,
    jobTitle: site.jobTitle,
    nationality: "Italian",
    homeLocation: { "@type": "Place", name: site.location },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Politecnico di Milano" },
    worksFor: { "@type": "Organization", name: "Squiz" },
    sameAs: [site.social.github, site.social.linkedin],
  };
}

/** Safe to embed in a <script type="application/ld+json"> tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
