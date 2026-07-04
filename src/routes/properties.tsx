import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { PropertyCard } from "@/components/property/PropertyCard";
import { FEATURED_PROPERTIES } from "@/lib/data";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [{ title: "Properties — Apexsky Nigeria" }],
  }),
  component: Properties,
});

function Properties() {
  return (
    <>
      <PageHero
        title="Properties"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Properties" }]}
      />
      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROPERTIES.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
