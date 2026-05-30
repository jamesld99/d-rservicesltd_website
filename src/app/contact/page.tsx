import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/shared/ContactForm";
import { MapSection } from "@/components/shared/MapSection";
import { NapBlock, OpeningHoursBlock } from "@/components/shared/NapBlock";
import { CallButton } from "@/components/shared/CallButton";
import { CompanyLegalNotice } from "@/components/shared/CompanyLegalNotice";
import { business, getDirectionsUrl } from "@/config/business";
import { breadcrumbSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";
import { Navigation } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Contact D & R Services",
  description:
    "Contact D & R Services in Arley, Coventry. Call 01676 541569, request a quote, or get directions to our workshop at Unit 40, Springhill Ind Park.",
  path: "/contact",
  keywords: ["contact garage Coventry", "D & R Services phone", "garage Arley contact"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="bg-brand-900 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h1 className="text-4xl font-bold md:text-5xl">Contact Us</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">
            Call {business.phone} for immediate assistance. {business.company.legalName} trading
            as {business.name} — complete the form below to request a quote for MOT testing,
            servicing, or repairs.
          </p>
          <div className="mt-8">
            <CallButton size="lg" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <NapBlock />
              <OpeningHoursBlock />
              <CompanyLegalNotice variant="inline" />
              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-brand-700 px-5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-2xl font-semibold text-brand-900">Request a Quote</h2>
              <ContactForm id="quote-form" />
            </div>
          </div>
          <div className="mt-16">
            <MapSection title="Our Location" />
          </div>
        </div>
      </section>
    </>
  );
}

export const revalidate = 86400;
