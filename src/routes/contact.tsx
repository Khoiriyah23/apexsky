import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { MeetApexsky } from "@/components/sections/MeetApexsky";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{ title: "Contact — Apexsky Nigeria" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
      />
      <MeetApexsky />
      <ContactCTA />
    </>
  );
}
