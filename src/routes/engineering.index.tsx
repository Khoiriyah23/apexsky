import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { EngineeringServiceCard } from "@/components/engineering/EngineeringServiceCard";
import { useEngineeringServices } from "@/hooks/useEngineeringServices";
import { ENGINEERING_CATEGORIES, type EngineeringCategory } from "@/lib/engineering";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/engineering/")({
  head: () => ({
    meta: [
      { title: "Engineering & Project Services — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "Feasibility studies, design & planning, site investigation, surveying, project management, construction supervision, and risk & quality assurance — Apexsky's engineering services.",
      },
    ],
  }),
  component: EngineeringCatalogue,
});

type CategoryFilter = "all" | EngineeringCategory;

function EngineeringCatalogue() {
  const { data: services, isLoading } = useEngineeringServices();
  const [category, setCategory] = useState<CategoryFilter>("all");

  const all = services ?? [];
  const filtered = useMemo(
    () => (category === "all" ? all : all.filter((s) => s.category === category)),
    [all, category],
  );

  return (
    <>
      <PageHero
        title="Engineering & Project Services"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Engineering & Project Services" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            From feasibility through construction supervision, our engineering team supports
            clients across the full project lifecycle — with clear scope, deliverables, and a
            named point of contact at every stage.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs font-medium transition",
                category === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background hover:border-foreground",
              )}
            >
              All services
            </button>
            {ENGINEERING_CATEGORIES.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setCategory(c.value)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition",
                  category === c.value
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background hover:border-foreground",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-10">
            {isLoading ? (
              <div className="grid h-40 place-items-center text-muted-foreground">
                <Loader2 className="size-5 animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {all.length === 0
                  ? "Service details coming soon."
                  : "No services in this category yet."}
              </p>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((service) => (
                  <EngineeringServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
