import Link from "next/link";
import { CallButton, QuoteLink } from "@/components/shared/CallButton";
import { NapBlock, OpeningHoursBlock } from "@/components/shared/NapBlock";
import { services } from "@/data/services";
import type { LocationItem } from "@/data/locations";

type LocationPageTemplateProps = {
  location: LocationItem;
  intro: string;
  localCopy: string[];
};

export function LocationPageTemplate({
  location,
  intro,
  localCopy,
}: LocationPageTemplateProps) {
  return (
    <>
      <section className="bg-brand-900 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-200">
            Our Workshop
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">
            {location.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton size="lg" />
            <QuoteLink variant="outline" className="border-white/30 text-white hover:bg-white/10" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <div className="space-y-6">
              {localCopy.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="leading-relaxed text-slate-600">
                  {paragraph}
                </p>
              ))}
              <h2 className="text-2xl font-bold text-brand-900">Garage Services in Arley</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={service.href}
                      className="block rounded-lg border border-slate-200 p-4 text-sm font-medium text-brand-800 hover:border-brand-200 hover:bg-brand-50"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-brand-50 p-6">
                <h2 className="text-lg font-semibold text-brand-900">Workshop Address</h2>
                <div className="mt-3 text-sm text-slate-600">
                  <NapBlock />
                </div>
                <div className="mt-4">
                  <OpeningHoursBlock />
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-brand-50 p-6">
                <h2 className="text-lg font-semibold text-brand-900">Book an Appointment</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Call D & R Services for MOT testing, servicing, and repairs.
                </p>
                <div className="mt-4 space-y-3">
                  <CallButton className="w-full" />
                  <QuoteLink className="w-full" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
