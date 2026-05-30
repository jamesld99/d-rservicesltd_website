import Link from "next/link";
import {
  Award,
  BadgePoundSterling,
  Car,
  ClipboardCheck,
  Hammer,
  Settings,
  Snowflake,
  Truck,
  Bus,
  CarFront,
  Wrench,
} from "lucide-react";
import { services } from "@/data/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const iconMap = {
  "clipboard-check": ClipboardCheck,
  car: Car,
  "car-front": CarFront,
  bus: Bus,
  truck: Truck,
  wrench: Wrench,
  settings: Settings,
  snowflake: Snowflake,
  hammer: Hammer,
  caravan: Car,
} as const;

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-heading" className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 id="services-heading" className="text-3xl font-bold text-brand-900">
            Garage Services in Arley & Coventry
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            From MOT testing and servicing to repairs and air conditioning, we provide
            honest advice and reliable workmanship for local drivers.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Wrench;
            return (
              <Card key={service.slug} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>
                    <Link href={service.href} className="hover:text-brand-700">
                      {service.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{service.shortDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={service.href}
                    className="text-sm font-semibold text-brand-700 hover:text-brand-900"
                  >
                    Learn more →
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Award,
      title: "Friendly Team",
      description: "Approachable staff who explain work clearly and answer your questions.",
    },
    {
      icon: BadgePoundSterling,
      title: "Honest Pricing",
      description: "Transparent quotes and itemised invoices with no unnecessary upsells.",
    },
    {
      icon: Wrench,
      title: "Reliable Workmanship",
      description: "Experienced technicians delivering quality repairs and servicing.",
    },
    {
      icon: Car,
      title: "Classic Car Experience",
      description: "Knowledgeable care for older and classic vehicles.",
    },
  ];

  return (
    <section aria-labelledby="why-heading" className="bg-brand-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 id="why-heading" className="text-3xl font-bold text-brand-900">
            Why Choose D & R Services
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Trusted by local drivers in Arley and the surrounding area for honest advice,
            fair pricing, and dependable garage services.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-xl border border-brand-100 bg-white p-6 shadow-sm"
            >
              <reason.icon className="mb-4 h-8 w-8 text-brand-700" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-brand-900">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
        <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Honest advice before any work begins",
            "Fair pricing with clear communication",
            "Trusted by local drivers and families",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
              <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
