import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallButton } from "@/components/shared/CallButton";
import { faqs } from "@/data/faq";
import { breadcrumbSchema, faqPageSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about MOT testing, vehicle servicing, repairs, and garage services at D & R Services in Arley, Coventry.",
  path: "/faq",
  keywords: ["MOT FAQ", "how long does MOT take", "MOT class explained"],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
          faqPageSchema(faqs),
        ]}
      />
      <section className="bg-brand-900 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h1 className="text-4xl font-bold md:text-5xl">Frequently Asked Questions</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">
            Clear answers about MOT testing, servicing, repairs, and our garage services in
            Arley and Coventry.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 rounded-xl border border-brand-100 bg-brand-50 p-6">
            <h2 className="text-lg font-semibold text-brand-900">Still have questions?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Call us directly or visit our{" "}
              <Link href="/contact" className="font-semibold text-brand-700 hover:underline">
                contact page
              </Link>{" "}
              to request a quote.
            </p>
            <div className="mt-4">
              <CallButton />
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-semibold text-brand-900">Related Resources</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/services/mot-testing" className="text-brand-700 hover:underline">
                  MOT Testing in Arley
                </Link>
              </li>
              <li>
                <Link href="/blog/understanding-mot-classes-explained" className="text-brand-700 hover:underline">
                  Understanding MOT Classes
                </Link>
              </li>
              <li>
                <Link href="/blog/mot-checklist-for-uk-drivers" className="text-brand-700 hover:underline">
                  MOT Checklist for UK Drivers
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export const revalidate = 86400;
