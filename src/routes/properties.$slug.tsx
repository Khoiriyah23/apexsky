import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowUpRight, Bath, BedDouble, ChevronRight, MapPin, Ruler, Share2 } from "lucide-react";
import { useState } from "react";
import {
  coverImage,
  displaySizeSqm,
  formatPrice,
  galleryImages,
  locationLabel,
  type Property,
  type PropertyStatus,
} from "@/lib/data";
import { propertyBySlugQueryOptions, similarPropertiesQueryOptions } from "@/hooks/useProperties";
import { inquireUrl } from "@/lib/whatsapp";
import { PropertyInquiryForm } from "@/components/property/PropertyInquiryForm";
import { PropertyInspectionForm } from "@/components/property/PropertyInspectionForm";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PropertyDisclaimer } from "@/components/property/PropertyDisclaimer";
import { AntiFraudNotice } from "@/components/shared/AntiFraudNotice";
import { MeetApexsky } from "@/components/sections/MeetApexsky";
import { FAQPreview } from "@/components/sections/FAQPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STATUS_LABEL: Record<PropertyStatus, string> = {
  available: "Available",
  under_construction: "Under construction",
  sold: "Sold",
  let: "Let",
  reserved: "Reserved",
  under_offer: "Under offer",
  coming_soon: "Coming soon",
};
const STATUS_STYLES: Record<PropertyStatus, string> = {
  available: "bg-status-available text-white",
  under_construction: "bg-status-construction text-black/80",
  sold: "bg-status-sold text-white",
  let: "bg-status-let text-white",
  reserved: "bg-status-reserved text-black/80",
  under_offer: "bg-status-under-offer text-black/80",
  coming_soon: "bg-status-coming-soon text-white",
};

export const Route = createFileRoute("/properties/$slug")({
  loader: async ({ params, context }) => {
    const property = await context.queryClient.ensureQueryData(
      propertyBySlugQueryOptions(params.slug),
    );
    if (!property) throw notFound();
    const similar = await context.queryClient.ensureQueryData(
      similarPropertiesQueryOptions(property.category, property.id, 2),
    );
    return { property, similar };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.property.title} — Apexsky Nigeria` },
          {
            name: "description",
            content:
              loaderData.property.description ?? locationLabel(loaderData.property),
          },
          { property: "og:title", content: loaderData.property.title },
          { property: "og:description", content: locationLabel(loaderData.property) },
          { property: "og:image", content: coverImage(loaderData.property) },
        ]
      : [{ title: "Property — Apexsky Nigeria" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-page py-32 text-center">
      <h1 className="font-display text-3xl font-semibold">Property not found</h1>
      <p className="mt-3 text-muted-foreground">
        This listing may have been let, sold, or moved. Browse other options.
      </p>
      <Link
        to="/properties"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background"
      >
        Back to properties
      </Link>
    </div>
  ),
  component: PropertyDetailPage,
});

function PropertyDetailPage() {
  const data = Route.useLoaderData() as { property: Property; similar: Property[] };
  const property = data.property;
  const similar = data.similar;
  const gallery = galleryImages(property);
  const [active, setActive] = useState<string>(gallery[0] ?? coverImage(property));
  const size = displaySizeSqm(property);

  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: property.title, text: locationLabel(property), url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied");
      }
    } catch {
      /* user cancelled */
    }
  }

  type Row = [string, string | number | undefined | null];
  const detailRows: Row[] = (() => {
    if (property.category === "residential") {
      return [
        ["Bedrooms", property.bedrooms] as Row,
        ["Bathrooms", property.bathrooms] as Row,
        ["Balcony", property.balcony_count] as Row,
        ["Parking", property.parking_info] as Row,
        ["Built Up Area", property.built_up_area] as Row,
        ["Built Year", property.built_year] as Row,
      ];
    }
    if (property.category === "commercial") {
      return [
        ["Built Up Area", property.built_up_area] as Row,
        ["Dimensions", property.dimensions] as Row,
        ["Carpet Area", property.carpet_area] as Row,
        ["Built Year", property.built_year] as Row,
        ["Parking", property.parking_info] as Row,
        ["Bathrooms", property.bathrooms] as Row,
      ];
    }
    return [
      ["Land Size", property.land_size ? `${property.land_size} sqm` : null] as Row,
      ["Dimensions", property.dimensions] as Row,
    ];
  })().filter(([, v]) => v !== undefined && v !== null && v !== "" && v !== "—");

  return (
    <>
      <div className="border-b border-border bg-background pt-24">
        <div className="container-page flex flex-wrap items-center gap-1.5 py-4 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link to="/properties" className="hover:text-foreground">Properties</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{property.title}</span>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <img src={active} alt={property.title} className="aspect-[4/3] w-full object-cover" />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {gallery.slice(0, 3).map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActive(src)}
                    className={cn(
                      "overflow-hidden rounded-xl border transition",
                      active === src ? "border-foreground" : "border-border hover:border-foreground/50",
                    )}
                  >
                    <img src={src} alt="" className="aspect-[4/3] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div id="inquiry" className="mt-10 scroll-mt-28">
              <PropertyInquiryForm
                propertyId={property.id}
                propertyTitle={property.title}
                referenceNumber={property.reference_number}
              />
            </div>

            <div id="book-inspection" className="mt-6 scroll-mt-28">
              <PropertyInspectionForm
                propertyId={property.id}
                propertyTitle={property.title}
                referenceNumber={property.reference_number}
              />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
                  {property.title}
                </h1>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4" /> {locationLabel(property)}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Ref: {property.reference_number}
                </p>
              </div>
              <button
                type="button"
                onClick={share}
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
              >
                <Share2 className="size-3.5" /> Share
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium",
                  STATUS_STYLES[property.status],
                )}
              >
                {STATUS_LABEL[property.status]}
              </span>
              <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize">
                For {property.listing_type}
              </span>
              <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize">
                {property.category}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {property.bedrooms != null && property.bedrooms > 0 && (
                <span className="inline-flex items-center gap-1.5"><BedDouble className="size-4" /> {property.bedrooms} bedrooms</span>
              )}
              {property.bathrooms != null && property.bathrooms > 0 && (
                <span className="inline-flex items-center gap-1.5"><Bath className="size-4" /> {property.bathrooms} baths</span>
              )}
              {size != null && (
                <span className="inline-flex items-center gap-1.5"><Ruler className="size-4" /> {size} sqm</span>
              )}
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Price</div>
              <div className="mt-1 font-display text-3xl font-semibold">{formatPrice(property)}</div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={inquireUrl(property.title, property.reference_number)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-medium text-whatsapp-foreground transition-opacity hover:opacity-90"
                >
                  Inquire on WhatsApp <ArrowUpRight className="size-4" />
                </a>
                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background"
                >
                  Send inquiry
                </a>
                <a
                  href="#book-inspection"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted"
                >
                  Book inspection
                </a>
              </div>
            </div>

            <div className="mt-4">
              <AntiFraudNotice />
            </div>

            {property.description && (
              <div className="mt-8">
                <h2 className="font-display text-xl font-semibold">Description</h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {property.description}
                </p>
              </div>
            )}

            <div className="mt-8">
              <h2 className="font-display text-xl font-semibold">Details</h2>
              <dl className="mt-4 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-2xl border border-border sm:grid-cols-2 sm:divide-y-0">
                {detailRows.map(([label, value], i) => (
                  <div
                    key={label}
                    className={cn(
                      "flex items-center justify-between gap-4 bg-card px-4 py-3 text-sm",
                      "sm:border-b sm:border-border",
                      i >= detailRows.length - 2 && "sm:border-b-0",
                      i % 2 === 1 && "sm:border-l sm:border-border",
                    )}
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium text-foreground">
                      {value !== undefined && value !== null && value !== "" ? value : "—"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {property.amenities.length > 0 && (
              <div className="mt-8">
                <h2 className="font-display text-xl font-semibold">Amenities</h2>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {property.amenities.map((a) => (
                    <li
                      key={a.id}
                      className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm"
                    >
                      <span className="size-1.5 rounded-full bg-brand" />
                      {a.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <PropertyDisclaimer />
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container-page">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-display text-2xl font-semibold md:text-3xl">Similar Properties</h2>
              <Link
                to="/properties"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium hover:bg-muted"
              >
                View all <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {similar.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          </div>
        </section>
      )}

      <FAQPreview />
      <ContactCTA />
      <MeetApexsky />
    </>
  );
}
