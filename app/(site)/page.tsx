import Hero from "@/components/landing/Hero";
import CategoryGrid from "@/components/landing/CategoryGrid";
import TemplateGallery from "@/components/landing/TemplateGallery";
import HowItWorks from "@/components/landing/HowItWorks";
import Pricing from "@/components/landing/Pricing";
import SongsPreview from "@/components/landing/SongsPreview";
import Reviews from "@/components/landing/Reviews";
import CTASection from "@/components/landing/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <TemplateGallery />
      <HowItWorks />
      <Pricing />
      <SongsPreview />
      <Reviews />
      <CTASection />
    </>
  );
}
