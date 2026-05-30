import { business } from "./business";

export const siteConfig = {
  name: business.name,
  description: business.description,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.drservices.co.uk",
  ogImage: "/images/og-default.jpg",
  locale: "en_GB",
  revalidate: 86400,
} as const;
