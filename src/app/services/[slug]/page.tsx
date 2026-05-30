import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";
import { services, getServiceBySlug } from "@/data/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {};
  }

  return createPageMetadata({
    title: service.title,
    description: service.shortDescription,
    path: service.href,
    keywords: [service.targetKeyword],
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/mot-testing" },
            { name: service.title, path: service.href },
          ]),
          serviceSchema({
            name: service.title,
            description: service.shortDescription,
            path: service.href,
          }),
        ]}
      />
      <ServicePageTemplate service={service} />
    </>
  );
}

export const revalidate = 86400;
