import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { EquipmentCard } from "@/components/equipment/EquipmentCard";
import { useEquipmentList } from "@/hooks/useEquipment";
import { EQUIPMENT_CATEGORIES, type EquipmentCategory } from "@/lib/equipment";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/equipment-rental/")({
  head: () => ({
    meta: [
      { title: "Equipment Rental — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "Flatbeds, lowbeds, cranes, forklifts, generators, and more — heavy equipment available for rent from Apexsky Nigeria, with mobilisation and operator support.",
      },
    ],
  }),
  component: EquipmentRentalCatalogue,
});

type CategoryFilter = "all" | EquipmentCategory;

function EquipmentRentalCatalogue() {
  const { data: equipmentList, isLoading } = useEquipmentList("rental");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const all = equipmentList ?? [];
  const filtered = useMemo(
    () => (category === "all" ? all : all.filter((e) => e.category === category)),
    [all, category],
  );

  return (
    <>
      <PageHero
        title="Equipment Rental"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Equipment Rental" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            Reliable heavy equipment for construction, logistics, and industrial projects —
            available for rent with clear rental terms, mobilisation support, and optional
            operators.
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
              All equipment
            </button>
            {EQUIPMENT_CATEGORIES.map((c) => (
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
                  ? "Equipment listings coming soon."
                  : "No equipment in this category yet."}
              </p>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((item) => (
                  <EquipmentCard key={item.id} equipment={item} />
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
