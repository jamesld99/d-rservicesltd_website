"use client";

import { Phone } from "lucide-react";
import { business } from "@/config/business";

export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand-800 bg-brand-900 p-3 shadow-2xl md:hidden">
      <a
        href={`tel:${business.phoneTel}`}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-accent-500 px-4 py-3 text-base font-bold text-white shadow-lg"
        aria-label={`Call ${business.name} now on ${business.phone}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call Now · {business.phone}
      </a>
    </div>
  );
}
