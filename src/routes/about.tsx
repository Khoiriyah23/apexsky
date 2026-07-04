import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import property1 from "@/assets/property-1.jpg";
import property4 from "@/assets/property-4.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { BenefitsSection } from "@/components/sections/Benefits";
import { MeetApexsky } from "@/components/sections/MeetApexsky";
import { TestimonialsSection } from "@/components/sections/Testimonials";
import { FAQPreview } from "@/components/sections/FAQPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Apexsky — Real Estate & Property Management in Nigeria" },
      {
        name: "description",
        content:
          "Apexsky Nigeria is a single-team real estate agency handling residential, commercial, and land transactions statewide — for local and diaspora clients.",
      },
      { property: "og:title", content: "About Apexsky Nigeria" },
      {
        property: "og:description",
        content: "One senior team. Residential, commercial, and land. Statewide across Nigeria.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "About Us" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <p className="text-sm font-medium text-brand uppercase tracking-widest">Our mission</p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-semibold md:text-5xl">
              Changing how Nigerians — home and abroad — access real estate.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:pt-10 md:text-lg">
            We built Apexsky to make property transactions in Nigeria straightforward and
            trustworthy. From verifying titles to coordinating lawyers, from Lagos duplexes to
            waterfront land in Ibeju-Lekki to Grade-A offices in Abuja — clients get one senior
            team that owns the process end-to-end, whether they're around the corner or across the
            Atlantic.
          </p>
        </div>

        <div className="container-page mt-14 grid gap-6 md:grid-cols-2">
          <img
            src={property1}
            alt="Modern residential home in Lagos"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <img
            src={property4}
            alt="Terrace residence in Ikoyi"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section className="border-y border-border py-20 md:py-28">
        <div className="container-page grid gap-12 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <p className="text-sm font-medium text-brand uppercase tracking-widest">About us</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              A boutique agency, built around clients.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Apexsky Nigeria specialises in residential, commercial, and land transactions across
              Nigerian states. We work with buyers, sellers, tenants, landlords, and investors —
              locally and in the diaspora — providing a smooth, straightforward process tailored
              to each client's needs.
            </p>
            <p>
              Every property we list is pre-screened for title authenticity. Every client gets a
              single senior contact. And every transaction — from a first WhatsApp message to keys
              in hand — is run by the same team, with no handoffs.
            </p>
          </div>
        </div>
      </section>

      <BenefitsSection heading="Benefits you get when you work with us" />
      <MeetApexsky />
      <TestimonialsSection />
      <FAQPreview />
      <ContactCTA />
    </>
  );
}
