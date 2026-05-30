import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesOverview, WhyChooseUs } from "@/components/sections/ServicesOverview";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import {
  ContactSection,
  GallerySection,
} from "@/components/sections/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseUs />
      <ReviewsSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}

export const revalidate = 86400;
