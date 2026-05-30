import type { Metadata } from "next";
import { business } from "@/config/business";
import { siteConfig } from "@/config/site";

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage,
  noIndex = false,
}: PageSeoOptions): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle =
    path === "/" ? `${title} | ${business.name}` : `${title} | ${business.name}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      ...keywords,
      business.name,
      "garage Coventry",
      "MOT Coventry",
      "garage Arley",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      title: fullTitle,
      description,
      siteName: business.name,
      images: [
        {
          url: ogImage ?? siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${business.name} - Automotive Workshop in Arley, Coventry`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage ?? siteConfig.ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
