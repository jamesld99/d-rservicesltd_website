import Link from "next/link";
import { CallButton, QuoteLink } from "@/components/shared/CallButton";
import { serviceContent } from "@/data/service-content";
import type { ServiceItem } from "@/data/services";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type ServicePageTemplateProps = {
  service: ServiceItem;
};

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const content = serviceContent[service.slug];

  if (!content) {
    return null;
  }

  const sections = [
    { title: "What is it?", body: content.whatIsIt },
    { title: "Who needs it?", body: content.whoNeedsIt },
    { title: "Why is it important?", body: content.whyImportant },
    { title: "How much does it typically cost?", body: content.typicalCost },
    { title: "How long does it take?", body: content.typicalDuration },
    { title: "Why choose D & R Services?", body: content.whyChooseUs },
  ];

  return (
    <>
      <section className="bg-brand-900 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-200">
            {service.targetKeyword}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">
            {service.shortDescription}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton size="lg" />
            <QuoteLink variant="outline" className="border-white/30 text-white hover:bg-white/10" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <div className="space-y-10">
              {sections.map((section) => (
                <article key={section.title}>
                  <h2 className="text-2xl font-bold text-brand-900">{section.title}</h2>
                  <p className="mt-3 leading-relaxed text-slate-600">{section.body}</p>
                </article>
              ))}

              {content.faqs.length > 0 && (
                <div>
                  <h2 className="mb-4 text-2xl font-bold text-brand-900">
                    Frequently Asked Questions
                  </h2>
                  <Accordion type="single" collapsible className="w-full">
                    {content.faqs.map((faq, index) => (
                      <AccordionItem key={faq.question} value={`faq-${index}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-brand-50 p-6">
                <h2 className="text-lg font-semibold text-brand-900">Book Today</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Call us for availability or request a quote online.
                </p>
                <div className="mt-4 space-y-3">
                  <CallButton className="w-full" />
                  <QuoteLink className="w-full" />
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-brand-900">Related Pages</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {content.relatedLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-brand-700 hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
