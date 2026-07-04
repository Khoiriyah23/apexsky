import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [{ title: "Blog — Apexsky Nigeria" }],
  }),
  component: Blog,
});

function Blog() {
  return (
    <>
      <PageHero
        title="Blog"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />
      <section className="py-20 md:py-28">
        <div className="container-page max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Insights coming soon
          </h2>
          <p className="mt-4 text-muted-foreground">
            We're preparing a series on buying property from the diaspora, land-title verification
            in Nigeria, and rental yields across Lagos and Abuja. Check back shortly.
          </p>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
