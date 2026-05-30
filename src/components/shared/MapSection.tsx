import Link from "next/link";
import { MapPin, Navigation, Phone } from "lucide-react";
import { business, getDirectionsUrl, getFormattedAddress, getGoogleMapsEmbedUrl } from "@/config/business";
import { garageLocation } from "@/data/locations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type MapSectionProps = {
  title?: string;
  showDirections?: boolean;
};

export function MapSection({
  title = "Find Us",
  showDirections = true,
}: MapSectionProps) {
  return (
    <section aria-labelledby="map-heading" className="space-y-6">
      <h2 id="map-heading" className="text-2xl font-bold text-brand-900 md:text-3xl">
        {title}
      </h2>
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
              <div>
                <p className="font-semibold text-brand-900">{business.name}</p>
                <p className="text-sm text-slate-600">{getFormattedAddress()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
              <a
                href={`tel:${business.phoneTel}`}
                className="font-semibold text-brand-800 hover:text-brand-600"
              >
                {business.phone}
              </a>
            </div>
            {showDirections && (
              <Button asChild className="w-full">
                <a
                  href={getDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>
              </Button>
            )}
            <Button asChild variant="call" className="w-full">
              <a href={`tel:${business.phoneTel}`}>Call Now</a>
            </Button>
          </CardContent>
        </Card>
        <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
          <iframe
            title={`Google Map showing ${business.name} location`}
            src={getGoogleMapsEmbedUrl()}
            className="h-[320px] w-full md:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
      <p className="text-sm text-slate-500">
        Our workshop is in{" "}
        <Link href={garageLocation.href} className="text-brand-700 hover:underline">
          Arley
        </Link>
        , {getFormattedAddress()}.
      </p>
    </section>
  );
}
