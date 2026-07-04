import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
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
      <FeaturedProperties />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQPreview />
      <ContactCTA />
    </>
  );
}
