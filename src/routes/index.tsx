import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { DivisionsGrid } from "@/components/sections/DivisionsGrid";
import { CompanyVideoSection } from "@/components/sections/CompanyVideoSection";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { BenefitsSection } from "@/components/sections/Benefits";
import { TestimonialsSection } from "@/components/sections/Testimonials";
import { FAQPreview } from "@/components/sections/FAQPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <DivisionsGrid />
      <CompanyVideoSection />
      <FeaturedProperties />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQPreview />
      <ContactCTA />
    </>
  );
}
