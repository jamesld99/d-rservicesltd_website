import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallButton, QuoteLink } from "@/components/shared/CallButton";
import { CompanyLegalNotice } from "@/components/shared/CompanyLegalNotice";
import { business } from "@/config/business";
import { galleryImages } from "@/data/gallery";
import { breadcrumbSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About D & R Services",
  description:
    "Learn about D & R Services Ltd — a trusted local garage in Arley, Coventry known for honest pricing, reliable workmanship, and friendly customer service.",
  path: "/about",
  keywords: ["about D & R Services", "garage Arley", "local garage Coventry"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <section className="bg-brand-900 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h1 className="text-4xl font-bold md:text-5xl">About D & R Services</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">
            {business.company.legalName} trading as {business.name} — a trusted local garage in
            Arley, Coventry built on reliability, honest pricing, and friendly customer service.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-2 md:px-6">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-brand-900">Our Story</h2>
            <p className="leading-relaxed text-slate-600">
              {business.name} is operated by {business.company.legalName}, a{" "}
              {business.company.type.toLowerCase()} registered in{" "}
              {business.company.jurisdiction}. Our workshop at Unit 40, Springhill Ind Park serves
              drivers across Arley and the surrounding area with professional MOT testing, vehicle
              servicing, and repairs.
            </p>
            <p className="leading-relaxed text-slate-600">
              We believe a good garage should explain work clearly, provide fair quotes, and
              treat every customer with respect — whether you drive a daily commuter, a family
              car, or a classic vehicle. That philosophy has earned us a loyal local following
              and recommendations from friends and families across the area.
            </p>
            <p className="leading-relaxed text-slate-600">
              From MOT testing and routine servicing to air conditioning regas, car body repairs,
              and motorhome MOT, we offer comprehensive garage services under one roof.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <QuoteLink />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
            <Image
              src={galleryImages[1]?.src ?? "/images/workshop/workshop-2.jpg"}
              alt="Vehicle servicing at D & R Services workshop in Arley"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-3xl font-bold text-brand-900">What We Stand For</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Reliability",
                text: "Quality workmanship you can depend on, every visit.",
              },
              {
                title: "Customer Service",
                text: "Friendly staff who listen and communicate clearly.",
              },
              {
                title: "Honest Pricing",
                text: "Transparent quotes with itemised invoices.",
              },
              {
                title: "Local Reputation",
                text: "Trusted by drivers across Warwickshire.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-brand-100 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <CompanyLegalNotice variant="panel" />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-3xl font-bold text-brand-900">Inside Our Workshop</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.slice(0, 3).map((image) => (
              <figure
                key={image.src}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/contact" className="font-semibold text-brand-700 hover:underline">
              Visit us or get directions →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}

export const revalidate = 86400;
