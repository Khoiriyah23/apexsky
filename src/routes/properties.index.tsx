import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Bath, BedDouble, LayoutGrid, List, Loader2, MapPin, Ruler, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { PropertyCard } from "@/components/property/PropertyCard";
import {
  coverImage,
  displaySizeSqm,
  formatPrice,
  locationLabel,
  type ListingType,
  type PropertyCategory,
  type PropertyStatus,
} from "@/lib/data";
import { useProperties } from "@/hooks/useProperties";
import { useQuickWhatsAppInquire } from "@/hooks/useQuickWhatsAppInquire";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  listingType: z.string().optional(),
  price: z.string().optional(),
});

export const Route = createFileRoute("/properties/")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Properties — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "Browse residential, commercial, and land listings for sale and rent across Nigeria — curated by Apexsky.",
      },
    ],
  }),
  component: Properties,
});

type View = "grid" | "list";
type CategoryFilter = "all" | PropertyCategory;
type ListingFilter = "all" | ListingType;
type LocationFilter = string;
type PriceFilter = "all" | "under100" | "100to250" | "250to500" | "over500";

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

function priceMillions(price: number): number {
  return price / 1_000_000;
}

function Properties() {
  const incoming = Route.useSearch();
  const { data: properties, isLoading } = useProperties();
  const quickInquire = useQuickWhatsAppInquire();
  const [view, setView] = useState<View>("grid");
  const [query, setQuery] = useState(incoming.q ?? "");
  const [category, setCategory] = useState<CategoryFilter>(
    (incoming.category as CategoryFilter) ?? "all",
  );
  const [listing, setListing] = useState<ListingFilter>(
    (incoming.listingType as ListingFilter) ?? "all",
  );
  const [location, setLocation] = useState<LocationFilter>("all");
  const [price, setPrice] = useState<PriceFilter>((incoming.price as PriceFilter) ?? "all");

  const all = properties ?? [];

  const locations = useMemo(
    () => Array.from(new Set(all.map((p) => p.location_city).filter(Boolean))),
    [all],
  );

  const filtered = useMemo(
    () =>
      all.filter((p) => {
        if (category !== "all" && p.category !== category) return false;
        if (listing !== "all" && p.listing_type !== listing) return false;
        if (
          location !== "all" &&
          !locationLabel(p).toLowerCase().includes(location.toLowerCase())
        )
          return false;
        if (price !== "all") {
          const m = priceMillions(p.price);
          if (price === "under100" && m >= 100) return false;
          if (price === "100to250" && (m < 100 || m >= 250)) return false;
          if (price === "250to500" && (m < 250 || m >= 500)) return false;
          if (price === "over500" && m < 500) return false;
        }
        if (query.trim()) {
          const q = query.trim().toLowerCase();
          const matches =
            p.title.toLowerCase().includes(q) || locationLabel(p).toLowerCase().includes(q);
          if (!matches) return false;
        }
        return true;
      }),
    [all, category, listing, location, price, query],
  );

  return (
    <>
      <PageHero
        title="Properties"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Properties" }]}
      />

      <section className="pt-10 pb-6 md:pt-14">
        <div className="container-page">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by property title or location…"
              className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition focus:border-foreground"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{filtered.length}</span> of{" "}
              {all.length} results
            </p>
            <div className="inline-flex items-center gap-1 rounded-full border border-border p-1">
              <button
                type="button"
                onClick={() => setView("grid")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition",
                  view === "grid" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
                aria-pressed={view === "grid"}
              >
                <LayoutGrid className="size-3.5" /> Grid
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition",
                  view === "list" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
                aria-pressed={view === "list"}
              >
                <List className="size-3.5" /> List
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
            <SelectField
              label="Location"
              value={location}
              onChange={setLocation}
              options={[["all", "All locations"], ...locations.map((l) => [l, l] as [string, string])]}
            />
            <SelectField
              label="Type"
              value={listing}
              onChange={(v) => setListing(v as ListingFilter)}
              options={[
                ["all", "For sale or rent"],
                ["sale", "For sale"],
                ["rent", "For rent"],
              ]}
            />
            <SelectField
              label="Category"
              value={category}
              onChange={(v) => setCategory(v as CategoryFilter)}
              options={[
                ["all", "All categories"],
                ["residential", "Residential"],
                ["commercial", "Commercial"],
                ["land", "Land"],
              ]}
            />
            <SelectField
              label="Price range"
              value={price}
              onChange={(v) => setPrice(v as PriceFilter)}
              options={[
                ["all", "Any price"],
                ["under100", "Under ₦100M"],
                ["100to250", "₦100M – ₦250M"],
                ["250to500", "₦250M – ₦500M"],
                ["over500", "Over ₦500M"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page">
          {isLoading ? (
            <div className="grid h-40 place-items-center text-muted-foreground">
              <Loader2 className="size-5 animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground">
              {all.length === 0
                ? "No properties listed yet."
                : "No properties match those filters. Try widening the search."}
            </div>
          ) : view === "grid" ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map((p) => (
                <article
                  key={p.id}
                  className="group relative grid gap-5 overflow-hidden rounded-2xl border border-border bg-card p-4 transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-foreground/40 sm:grid-cols-[minmax(0,240px)_1fr] sm:p-5"
                >
                  <Link
                    to="/properties/$slug"
                    params={{ slug: p.slug }}
                    aria-label={`View details for ${p.title}`}
                    className="absolute inset-0 z-10"
                  >
                    <span className="sr-only">View details</span>
                  </Link>
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={coverImage(p)}
                      alt={p.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-xs font-medium",
                            STATUS_STYLES[p.status],
                          )}
                        >
                          {STATUS_LABEL[p.status]}
                        </span>
                        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize">
                          For {p.listing_type} · {p.category}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-semibold group-hover:underline">
                        {p.title}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-3.5" /> {locationLabel(p)}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        {p.bedrooms != null && p.bedrooms > 0 && (
                          <span className="inline-flex items-center gap-1"><BedDouble className="size-3.5" /> {p.bedrooms} bd</span>
                        )}
                        {p.bathrooms != null && p.bathrooms > 0 && (
                          <span className="inline-flex items-center gap-1"><Bath className="size-3.5" /> {p.bathrooms} ba</span>
                        )}
                        {displaySizeSqm(p) != null && (
                          <span className="inline-flex items-center gap-1"><Ruler className="size-3.5" /> {displaySizeSqm(p)} sqm</span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4">
                      <div>
                        <div className="text-xs text-muted-foreground">Price</div>
                        <div className="font-display text-xl font-semibold">{formatPrice(p)}</div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          quickInquire(p);
                        }}
                        className="relative z-20 inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-2 text-xs font-medium text-whatsapp-foreground hover:opacity-90"
                      >
                        Inquire <ArrowUpRight className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none transition focus:border-foreground"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>{l}</option>
        ))}
      </select>
    </label>
  );
}
