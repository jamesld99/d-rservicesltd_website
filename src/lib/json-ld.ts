import { business, getFormattedAddress } from "@/config/business";
import { siteConfig } from "@/config/site";
import type { Review } from "@/data/reviews";
import type { FaqItem } from "@/data/faq";

function openingHoursSpecification() {
  return business.openingHours
    .filter((slot) => slot.opens && slot.closes)
    .flatMap((slot) =>
      slot.days.map((day) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: day,
        opens: slot.opens,
        closes: slot.closes,
      })),
    );
}

export function localBusinessSchema(reviews: Review[]) {
  const ratings = reviews.map((r) => r.rating);
  const reviewCount = reviews.length;
  const ratingValue =
    reviewCount > 0
      ? ratings.reduce((sum, r) => sum + r, 0) / reviewCount
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AutoRepair"],
    "@id": `${siteConfig.url}/#organization`,
    name: business.name,
    legalName: business.company.legalName,
    alternateName: [business.alternateName, business.company.legalNameFull],
    description: business.description,
    url: siteConfig.url,
    telephone: business.phoneTel,
    email: business.email,
    image: `${siteConfig.url}/images/workshop/workshop-1.jpg`,
    priceRange: "££",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.unit}, ${business.address.streetAddress}`,
      addressLocality: business.address.locality,
      addressRegion: business.address.county,
      postalCode: business.address.postcode,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    openingHoursSpecification: openingHoursSpecification(),
    sameAs: [business.social.googleMaps],
    ...(ratingValue && reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: ratingValue.toFixed(1),
            reviewCount,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    review: reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.author,
      },
      datePublished: review.datePublished,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: review.content,
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: business.name,
    description: business.description,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    inLanguage: "en-GB",
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function serviceSchema(options: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: options.name,
    description: options.description,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    url: `${siteConfig.url}${options.path}`,
  };
}

export function faqPageSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleSchema(options: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: options.title,
    description: options.description,
    datePublished: options.datePublished,
    dateModified: options.dateModified,
    author: {
      "@type": "Organization",
      name: business.company.legalName,
      legalName: business.company.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: business.company.legalName,
      legalName: business.company.legalName,
      address: {
        "@type": "PostalAddress",
        addressLocality: getFormattedAddress(),
      },
    },
    mainEntityOfPage: `${siteConfig.url}${options.path}`,
    articleSection: options.category,
  };
}
