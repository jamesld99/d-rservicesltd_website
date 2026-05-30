import Image from "next/image";
import { galleryImages } from "@/data/gallery";
import { ContactForm } from "@/components/shared/ContactForm";
import { MapSection } from "@/components/shared/MapSection";
import { NapBlock, OpeningHoursBlock } from "@/components/shared/NapBlock";
import { CallButton } from "@/components/shared/CallButton";

export function GallerySection() {
  return (
    <section aria-labelledby="gallery-heading" className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 id="gallery-heading" className="text-3xl font-bold text-brand-900">
            Workshop Gallery
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Take a look inside our Arley workshop — professional bays, experienced
            technicians, and a friendly local garage atmosphere.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <figure
              key={image.src}
              className={`overflow-hidden rounded-xl border border-slate-200 ${
                index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className={`relative ${index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  loading={index < 2 ? "eager" : "lazy"}
                />
              </div>
              {image.caption && (
                <figcaption className="bg-white px-4 py-3 text-sm text-slate-600">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section aria-labelledby="contact-heading" className="bg-brand-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 id="contact-heading" className="text-3xl font-bold text-brand-900">
            Contact D & R Services
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Call us for immediate help or request a quote online. We are here to help with
            MOTs, servicing, repairs, and air conditioning.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <NapBlock />
            <OpeningHoursBlock />
            <CallButton size="lg" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-brand-900">Request a Quote</h3>
            <ContactForm />
          </div>
        </div>
        <div className="mt-16">
          <MapSection />
        </div>
      </div>
    </section>
  );
}
