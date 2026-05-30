"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business } from "@/config/business";
import { services } from "@/data/services";
import { garageLocation } from "@/data/locations";
import { CallButton } from "@/components/shared/CallButton";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const navItemClass =
  "inline-flex h-10 shrink-0 items-center px-2 text-sm font-medium leading-none text-slate-700 transition-colors hover:text-brand-700 xl:px-3";

const navDropdownTriggerClass =
  "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 border-0 bg-transparent px-2 text-sm font-medium leading-none text-slate-700 transition-colors hover:text-brand-700 xl:px-3";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-lg font-bold text-brand-900 md:text-xl">
            {business.name}
          </span>
          <span className="hidden text-xs text-slate-500 sm:block">
            {business.company.legalName} · MOT · Servicing · Repairs · Arley
          </span>
        </Link>

        <nav
          className="hidden h-10 flex-1 items-center justify-center gap-1 xl:gap-2 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.slice(0, 1).map((link) => (
            <Link key={link.href} href={link.href} className={navItemClass}>
              {link.label}
            </Link>
          ))}
          <div className="group relative flex h-10 items-center">
            <button
              type="button"
              className={navDropdownTriggerClass}
              aria-haspopup="true"
            >
              Services
            </button>
            <div className="invisible absolute left-0 top-full z-50 mt-2 w-64 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <Link href={garageLocation.href} className={navItemClass}>
            Our Garage
          </Link>
          {navLinks.slice(1).map((link) => (
            <Link key={link.href} href={link.href} className={navItemClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={`tel:${business.phoneTel}`}
            className="hidden h-10 items-center gap-2 text-sm font-semibold leading-none text-brand-800 lg:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {business.phone}
          </a>
          <CallButton size="sm" className="h-10 px-4" />
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-brand-900 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "border-t border-slate-200 bg-white lg:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Services
          </p>
          {services.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-brand-50"
              onClick={() => setMobileOpen(false)}
            >
              {service.title}
            </Link>
          ))}
          <Link
            href={garageLocation.href}
            className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50"
            onClick={() => setMobileOpen(false)}
          >
            Our Garage
          </Link>
          <div className="pt-4">
            <CallButton className="w-full" />
          </div>
        </nav>
      </div>
    </header>
  );
}
