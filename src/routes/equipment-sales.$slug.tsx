import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  equipmentBySlugQueryOptions,
  similarEquipmentQueryOptions,
} from "@/hooks/useEquipment";
import {
  categoryLabel,
  equipmentCoverImage,
  equipmentLocationLabel,
  EQUIPMENT_STATUS_LABEL,
  EQUIPMENT_STATUS_STYLES,
  EQUIPMENT_CONDITION_LABEL,
  type Equipment,
} from "@/lib/equipment";
import { EquipmentCard } from "@/components/equipment/EquipmentCard";
import { EquipmentQuoteForm } from "@/components/equipment/EquipmentQuoteForm";
import { whatsappUrl } from "@/lib/whatsapp";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/equipment-sales/$slug")({
  loader: async ({ params, context }) => {
    const equipment = await context.queryClient.ensureQueryData(
      equipmentBySlugQueryOptions(params.slug),
    );
    if (!equipment) throw notFound();
    const similar = await context.queryClient.ensureQueryData(
      similarEquipmentQueryOptions(equipment.category, equipment.id),
    );
    return { equipment, similar };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.equipment.name} — Apexsky Nigeria` },
          {
            name: "description",
            content: loaderData.equipment.description ?? loaderData.equipment.name,
          },
          { property: "og:title", content: loaderData.equipment.name },
          { property: "og:image", content: equipmentCoverImage(loaderData.equipment) ?? undefined },
        ]
      : [{ title: "Equipment — Apexsky Nigeria" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-page py-32 text-center">
      <h1 className="font-display text-3xl font-semibold">Equipment not found</h1>
      <p className="mt-3 text-muted-foreground">
        This listing may have moved. Browse our full equipment catalogue instead.
      </p>
      <Link
        to="/equipment-sales"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background"
      >
        Back to Equipment Sales
      </Link>
    </div>
  ),
  component: EquipmentSaleDetail,
});

function EquipmentSaleDetail() {
  const { equipment, similar } = Route.useLoaderData() as {
    equipment: Equipment;
    similar: Equipment[];
  };
  const gallery = equipment.images.length > 0 ? equipment.images : [];
  const cover = equipmentCoverImage(equipment);
  const [active, setActive] = useState<string | null>(gallery[0]?.image_url ?? cover);
  const { data: profile } = useCompanyProfile();

  const specRows: { label: string; value: string }[] = [
    { label: "Model", value: equipment.model ?? "" },
    { label: "Capacity", value: equipment.capacity ?? "" },
    { label: "Location", value: equipmentLocationLabel(equipment) },
    {
      label: "Condition",
      value: equipment.condition ? EQUIPMENT_CONDITION_LABEL[equipment.condition] : "",
    },
  ].filter((r) => r.value);

  const sections: { heading: string; body: string | null }[] = [
    { heading: "Description", body: equipment.description },
    { heading: "Specifications", body: equipment.specifications },
    { heading: "Warranty", body: equipment.warranty_info },
    { heading: "Delivery", body: equipment.delivery_info },
    { heading: "Installation", body: equipment.installation_info },
    { heading: "After-Sales Support", body: equipment.after_sales_support },
  ].filter((s) => s.body);

  return (
    <>
      <div className="border-b border-border bg-background pt-24">
        <div className="container-page flex flex-wrap items-center gap-1.5 py-4 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link to="/equipment-sales" className="hover:text-foreground">Equipment Sales</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{equipment.name}</span>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            {active && (
              <div className="overflow-hidden rounded-2xl border border-border">
                <img src={active} alt={equipment.name} className="aspect-[4/3] w-full object-cover" />
              </div>
            )}
            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {gallery.slice(0, 3).map((img) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActive(img.image_url)}
                    className={cn(
                      "overflow-hidden rounded-xl border transition",
                      active === img.image_url
                        ? "border-foreground"
                        : "border-border hover:border-foreground/50",
                    )}
                  >
                    <img src={img.image_url} alt="" className="aspect-[4/3] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {specRows.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-border p-5 sm:grid-cols-4">
                {specRows.map((r) => (
                  <div key={r.label}>
                    <p className="text-xs font-medium text-muted-foreground">{r.label}</p>
                    <p className="mt-1 text-sm font-medium">{r.value}</p>
                  </div>
                ))}
              </div>
            )}

            {sections.map((s) => (
              <div key={s.heading} className="mt-8">
                <h2 className="font-display text-xl font-semibold">{s.heading}</h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </div>
            ))}

            <div id="quote" className="mt-10 scroll-mt-28">
              <EquipmentQuoteForm equipmentId={equipment.id} equipmentName={equipment.name} mode="sale" />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-fit rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                {categoryLabel(equipment.category)}
              </span>
              <span
                className={`w-fit rounded-full border px-2.5 py-1 text-xs font-medium ${EQUIPMENT_STATUS_STYLES[equipment.status]}`}
              >
                {EQUIPMENT_STATUS_LABEL[equipment.status]}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
              {equipment.name}
            </h1>

            <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-5">
              <h3 className="font-display text-lg font-semibold">Get in touch</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill out the quote request form, or chat with us directly.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href="#quote"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:opacity-90"
                >
                  Request a Quote
                </a>
                <a
                  href={whatsappUrl(
                    `Hello Apexsky, I'd like to request a quote to purchase "${equipment.name}".`,
                    profile?.whatsapp_number ?? undefined,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted"
                >
                  Chat on WhatsApp <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container-page">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-display text-2xl font-semibold md:text-3xl">Related Equipment</h2>
              <Link
                to="/equipment-sales"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium hover:bg-muted"
              >
                View all <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((e) => (
                <EquipmentCard key={e.id} equipment={e} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA />
    </>
  );
}
