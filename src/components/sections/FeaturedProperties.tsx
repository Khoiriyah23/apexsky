import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { FEATURED_PROPERTIES } from "@/lib/data";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

export function FeaturedProperties() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest">Featured</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              Explore our latest properties
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              A curated selection across residential, commercial, and land — updated weekly.
            </p>
          </div>
          <Link
            to="/properties"
            className="tap inline-flex w-fit items-center gap-2 rounded-full border border-foreground/80 px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background"
          >
            View all
            <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>

        <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PROPERTIES.map((p) => (
            <RevealItem key={p.id}>
              <PropertyCard property={p} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
