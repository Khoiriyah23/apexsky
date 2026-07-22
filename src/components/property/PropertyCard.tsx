import { ArrowUpRight, Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  coverImage,
  displaySizeSqm,
  formatPrice,
  locationLabel,
  type Property,
  type PropertyStatus,
} from "@/lib/data";
import { useQuickWhatsAppInquire } from "@/hooks/useQuickWhatsAppInquire";
import { cn } from "@/lib/utils";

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

export function PropertyCard({ property }: { property: Property }) {
  const size = displaySizeSqm(property);
  const reduce = useReducedMotion();
  const isAvailable = property.status === "available";
  const quickInquire = useQuickWhatsAppInquire();

  function handleInquireClick(e: React.MouseEvent) {
    e.stopPropagation();
    e.preventDefault();
    quickInquire(property);
  }

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4, scale: 1.015 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-xl focus-within:ring-2 focus-within:ring-foreground/40"
    >
      <Link
        to="/properties/$slug"
        params={{ slug: property.slug }}
        aria-label={`View details for ${property.title}`}
        className="absolute inset-0 z-10"
      >
        <span className="sr-only">View details</span>
      </Link>

      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={coverImage(property)}
          alt={property.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.07]"
        />
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-medium capitalize",
              STATUS_STYLES[property.status],
              isAvailable && "pulse-available",
            )}
          >
            {STATUS_LABEL[property.status]}
          </span>
          <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium capitalize backdrop-blur">
            For {property.listing_type}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight group-hover:underline">
            {property.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5" /> {locationLabel(property)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {property.bedrooms != null && property.bedrooms > 0 && (
            <span className="inline-flex items-center gap-1">
              <BedDouble className="size-3.5" /> {property.bedrooms} bd
            </span>
          )}
          {property.bathrooms != null && property.bathrooms > 0 && (
            <span className="inline-flex items-center gap-1">
              <Bath className="size-3.5" /> {property.bathrooms} ba
            </span>
          )}
          {size != null && (
            <span className="inline-flex items-center gap-1">
              <Ruler className="size-3.5" /> {size} sqm
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <div className="text-xs text-muted-foreground">Price</div>
            <div className="font-display text-lg font-semibold">{formatPrice(property)}</div>
          </div>
          <button
            type="button"
            onClick={handleInquireClick}
            className="tap relative z-20 inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-2 text-xs font-medium text-whatsapp-foreground hover:opacity-90"
          >
            Inquire <ArrowUpRight className="size-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
