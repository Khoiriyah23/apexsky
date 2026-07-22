import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  engineeringServiceBySlugQueryOptions,
  similarEngineeringServicesQueryOptions,
} from "@/hooks/useEngineeringServices";
import { categoryLabel, engineeringCoverImage, type EngineeringService } from "@/lib/engineering";
import { EngineeringServiceCard } from "@/components/engineering/EngineeringServiceCard";
import { EngineeringConsultationForm } from "@/components/engineering/EngineeringConsultationForm";
import { whatsappUrl } from "@/lib/whatsapp";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/engineering/$slug")({
  loader: async ({ params, context }) => {
    const service = await context.queryClient.ensureQueryData(
      engineeringServiceBySlugQueryOptions(params.slug),
    );
    if (!service) throw notFound();
    const similar = await context.queryClient.ensureQueryData(
      similarEngineeringServicesQueryOptions(service.category, service.id, 3),
    );
    return { service, similar };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.service.title} — Apexsky Nigeria` },
          {
            name: "description",
            content: loaderData.service.client_problem ?? loaderData.service.title,
          },
          { property: "og:title", content: loaderData.service.title },
          { property: "og:image", content: engineeringCoverImage(loaderData.service) },
        ]
      : [{ title: "Service — Apexsky Nigeria" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-page py-32 text-center">
      <h1 className="font-display text-3xl font-semibold">Service not found</h1>
      <p className="mt-3 text-muted-foreground">
        This service may have moved. Browse our full catalogue instead.
      </p>
      <Link
        to="/engineering"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background"
      >
        Back to Engineering & Project Services
      </Link>
    </div>
  ),
  component: EngineeringServiceDetail,
});

function EngineeringServiceDetail() {
  const { service, similar } = Route.useLoaderData() as {
    service: EngineeringService;
    similar: EngineeringService[];
  };
  const gallery = service.images.length > 0 ? service.images : [];
  const cover = engineeringCoverImage(service);
  const [active, setActive] = useState<string>(gallery[0]?.image_url ?? cover);
  const { data: profile } = useCompanyProfile();

  const sections: { heading: string; body: string | null }[] = [
    { heading: "The problem this solves", body: service.client_problem },
    { heading: "Scope of work", body: service.scope },
    { heading: "Our process", body: service.process },
    { heading: "Deliverables", body: service.deliverables },
    { heading: "Suitable for", body: service.suitable_for },
  ].filter((s) => s.body);

  return (
    <>
      <div className="border-b border-border bg-background pt-24">
        <div className="container-page flex flex-wrap items-center gap-1.5 py-4 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link to="/engineering" className="hover:text-foreground">Engineering & Project Services</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{service.title}</span>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            {active && (
              <div className="overflow-hidden rounded-2xl border border-border">
                <img src={active} alt={service.title} className="aspect-[4/3] w-full object-cover" />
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
                    <img src={img.image_url} alt={img.caption ?? ""} className="aspect-[4/3] w-full object-cover" />
                  </button>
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

            <div id="consultation" className="mt-10 scroll-mt-28">
              <EngineeringConsultationForm serviceTitle={service.title} />
            </div>
          </div>

          <div>
            <span className="w-fit rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
              {categoryLabel(service.category)}
            </span>
            <h1 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
              {service.title}
            </h1>

            <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-5">
              <h3 className="font-display text-lg font-semibold">Get in touch</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill out the consultation form for a structured request, or chat with us directly.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href="#consultation"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:opacity-90"
                >
                  Request Consultation
                </a>
                <a
                  href={whatsappUrl(
                    `Hello Apexsky, I'd like to request a consultation for "${service.title}".`,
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
              <h2 className="font-display text-2xl font-semibold md:text-3xl">Related Services</h2>
              <Link
                to="/engineering"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium hover:bg-muted"
              >
                View all <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => (
                <EngineeringServiceCard key={s.id} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA />
    </>
  );
}
