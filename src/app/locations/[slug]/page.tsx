import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { LocationPageTemplate } from "@/components/templates/LocationPageTemplate";
import { getLocationBySlug, locationPages } from "@/data/locations";
import { breadcrumbSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";

const locationContent: Record<string, { intro: string; localCopy: string[] }> = {
  arley: {
    intro:
      "D & R Services is a local garage based on Springhill Ind Park in Arley — our only workshop, serving drivers across Warwickshire.",
    localCopy: [
      "Our garage at Unit 40, Springhill Ind Park is where all MOT testing, servicing, and repair work takes place. Arley drivers benefit from a full-service workshop on their doorstep.",
      "Whether you live in New Arley, Old Arley, or nearby villages, our team offers honest advice and clear pricing. Many local families have used our garage for years, trusting us with everyday cars and classic vehicles alike.",
      "For MOT testing, vehicle servicing, air conditioning regas, or car body repairs, call 01676 541569 or request a quote online.",
    ],
  },
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return locationPages.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return {};
  }

  return createPageMetadata({
    title: location.title,
    description: location.description,
    path: location.href,
    keywords: [location.targetKeyword, `MOT ${location.name}`, `garage ${location.name}`],
  });
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  const content = locationContent[slug];

  if (!location || !content) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: location.title, path: location.href },
        ])}
      />
      <LocationPageTemplate
        location={location}
        intro={content.intro}
        localCopy={content.localCopy}
      />
    </>
  );
}

export const revalidate = 86400;
