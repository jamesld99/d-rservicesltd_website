import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { reviews } from "@/data/reviews";
import { localBusinessSchema, websiteSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...createPageMetadata({
  title: "Trusted Local Garage in Arley, Coventry",
  description: business.description,
  path: "/",
  keywords: [
    "garage Arley",
    "garage Coventry",
    "MOT Coventry",
    "MOT Arley",
    "vehicle servicing Coventry",
    "car repairs Coventry",
  ],
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-white pb-20 text-slate-900 antialiased md:pb-0">
        <JsonLd data={[websiteSchema(), localBusinessSchema(reviews)]} />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
