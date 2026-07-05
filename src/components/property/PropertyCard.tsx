import { ArrowUpRight, Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Property, PropertyStatus } from "@/lib/data";
import { inquireUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<PropertyStatus, string> = {
  available: "Available",
  under_construction: "Under construction",
  sold: "Sold",
  let: "Let",
  reserved: "Reserved",
};

const STATUS_STYLES: Record<PropertyStatus, string> = {
  available: "bg-status-available text-white",
  under_construction: "bg-status-construction text-black/80",
  sold: "bg-status-sold text-white",
  let: "bg-status-let text-white",
  reserved: "bg-status-reserved text-black/80",
};

export function PropertyCard({ property }: { property: Property }) {
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-foreground/40">
      {/* Full-card click overlay */}
      <Link
        to="/properties/$id"
        params={{ id: property.id }}
        aria-label={`View details for ${property.title}`}
        className="absolute inset-0 z-10"
      >
        <span className="sr-only">View details</span>
      </Link>

      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-medium capitalize",
              STATUS_STYLES[property.status],
            )}
          >
            {STATUS_LABEL[property.status]}
          </span>
          <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium capitalize backdrop-blur">
            For {property.listingType}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight group-hover:underline">
            {property.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5" /> {property.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {property.beds != null && property.beds > 0 && (
            <span className="inline-flex items-center gap-1">
              <BedDouble className="size-3.5" /> {property.beds} bd
            </span>
          )}
          {property.baths != null && property.baths > 0 && (
            <span className="inline-flex items-center gap-1">
              <Bath className="size-3.5" /> {property.baths} ba
            </span>
          )}
          {property.sizeSqm != null && (
            <span className="inline-flex items-center gap-1">
              <Ruler className="size-3.5" /> {property.sizeSqm} sqm
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <div className="text-xs text-muted-foreground">Price</div>
            <div className="font-display text-lg font-semibold">{property.price}</div>
          </div>
          <a
            href={inquireUrl(property.title, property.id)}
            target="_blank"
            rel="noreferrer"
            onClick={stop}
            className="relative z-20 inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-2 text-xs font-medium text-whatsapp-foreground transition-opacity hover:opacity-90"
          >
            Inquire <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
