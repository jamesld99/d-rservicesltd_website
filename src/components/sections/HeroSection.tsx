"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Users, BadgePoundSterling, HeartHandshake } from "lucide-react";
import { CallButton, QuoteLink } from "@/components/shared/CallButton";

const trustIndicators = [
  { icon: Shield, label: "Highly Rated Local Garage" },
  { icon: Users, label: "Experienced Technicians" },
  { icon: BadgePoundSterling, label: "Honest Pricing" },
  { icon: HeartHandshake, label: "Friendly Service" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_50%)]" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:px-6 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-200">
            Automotive Workshop · Arley, Coventry
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Trusted Local Garage in Arley, Coventry
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100">
            MOT Testing, Vehicle Servicing, Repairs and Air Conditioning with Friendly
            Service and Honest Advice.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton size="lg" />
            <QuoteLink variant="outline" className="border-white/30 text-white hover:bg-white/10" />
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {trustIndicators.map((item) => (
              <li key={item.label} className="flex items-center gap-3 text-sm text-brand-100">
                <item.icon className="h-5 w-5 shrink-0 text-accent-400" aria-hidden="true" />
                {item.label}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
        >
          <Image
            src="/images/workshop/workshop-1.jpg"
            alt="D & R Services automotive workshop in Arley, Coventry"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
