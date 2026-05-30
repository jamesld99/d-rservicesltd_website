import Link from "next/link";
import { business, getFormattedAddress } from "@/config/business";
import { services } from "@/data/services";
import { garageLocation } from "@/data/locations";
import { NapBlock, OpeningHoursBlock } from "@/components/shared/NapBlock";
import { CallButton, PhoneLink } from "@/components/shared/CallButton";
import { CompanyLegalNotice } from "@/components/shared/CompanyLegalNotice";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4 md:px-6">
        <div>
          <h2 className="mb-4 text-lg font-bold text-white">{business.name}</h2>
          <p className="mb-2 text-sm leading-relaxed">
            Trusted local garage in Arley, Coventry. MOT testing, vehicle servicing,
            repairs, air conditioning, and motorhome MOT.
          </p>
          <p className="mb-4 text-xs text-slate-400">
            {business.company.legalName} trading as {business.name}
          </p>
          <CallButton />
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
            Services
          </h3>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services/mot-testing" className="hover:text-white">
                View all services
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
            Our Garage
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href={garageLocation.href} className="hover:text-white">
                {garageLocation.title}
              </Link>
            </li>
          </ul>
          <ul className="mt-6 space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <div className="text-white [&_strong]:text-white [&_span]:text-slate-300 [&_a]:text-white">
            <NapBlock />
          </div>
          <OpeningHoursBlock className="[&_h3]:text-white [&_li]:text-slate-300" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
          <CompanyLegalNotice />
          <div className="mt-4 flex flex-col gap-2 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {business.company.legalName}. All rights reserved.
            </p>
            <p>
              {getFormattedAddress()} ·{" "}
              <PhoneLink className="text-slate-300 hover:text-white" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
