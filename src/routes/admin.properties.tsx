import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Pencil, Plus, Star, Trash2, X, Upload, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  addAmenity,
  createProperty,
  deleteProperty,
  slugify,
  togglePropertyFeatured,
  updateProperty,
  useAdminAmenities,
  useAdminProperties,
  type PropertyInput,
} from "@/lib/admin-store";
import type {
  ListingType,
  PricePeriod,
  Property,
  PropertyCategory,
  PropertyStatus,
} from "@/lib/data";
import { formatPrice } from "@/lib/data";

export const Route = createFileRoute("/admin/properties")({
  head: () => ({
    meta: [
      { title: "Properties — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PropertiesAdmin,
});

function PropertiesAdmin() {
  const properties = useAdminProperties();
  const [editing, setEditing] = useState<Property | "new" | null>(null);

  return (
    <AdminLayout
      title="Properties"
      description="Manage listings, images, and amenities."
      actions={
        <Button onClick={() => setEditing("new")} className="rounded-full">
          <Plus className="mr-1 size-4" /> Add Property
        </Button>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-center">Featured</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {properties.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="font-medium">{p.title}</div>
                    <div className="text-xs text-muted-foreground">{p.location_area}</div>
                  </td>
                  <td className="px-4 py-3 capitalize">{p.category}</td>
                  <td className="px-4 py-3 capitalize">{p.listing_type}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs capitalize">
                      {p.status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatPrice(p)}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => togglePropertyFeatured(p.id)}
                      aria-label="Toggle featured"
                      className="rounded-full p-1 hover:bg-muted"
                    >
                      <Star
                        className={
                          "size-4 " +
                          (p.featured ? "fill-brand text-brand" : "text-muted-foreground")
                        }
                      />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => setEditing(p)}
                        className="rounded-md p-2 hover:bg-muted"
                        aria-label="Edit"
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${p.title}"?`)) {
                            deleteProperty(p.id);
                            toast.success("Property deleted.");
                          }
                        }}
                        className="rounded-md p-2 text-destructive hover:bg-destructive/10"
                        aria-label="Delete"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {properties.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-muted-foreground">
                    No properties yet. Click "Add Property" to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <PropertyFormModal
          initial={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </AdminLayout>
  );
}

// ---------------------------------------------------------------------------
// Form modal
// ---------------------------------------------------------------------------

const CATEGORIES: PropertyCategory[] = ["residential", "commercial", "land"];
const LISTING_TYPES: ListingType[] = ["sale", "rent"];
const STATUSES: PropertyStatus[] = [
  "available",
  "under_construction",
  "sold",
  "let",
  "reserved",
];
const PERIODS: (PricePeriod | "none")[] = ["none", "monthly", "annually", "per_sqm"];

type FormImage = { image_url: string; is_cover: boolean; sort_order: number };

function PropertyFormModal({
  initial,
  onClose,
}: {
  initial: Property | null;
  onClose: () => void;
}) {
  const amenities = useAdminAmenities();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugDirty, setSlugDirty] = useState(!!initial);
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<PropertyCategory>(initial?.category ?? "residential");
  const [listingType, setListingType] = useState<ListingType>(initial?.listing_type ?? "sale");
  const [status, setStatus] = useState<PropertyStatus>(initial?.status ?? "available");
  const [price, setPrice] = useState<string>(String(initial?.price ?? ""));
  const [currency, setCurrency] = useState(initial?.price_currency ?? "NGN");
  const [period, setPeriod] = useState<PricePeriod | "none">(initial?.price_period ?? "none");
  const [bedrooms, setBedrooms] = useState<string>(initial?.bedrooms?.toString() ?? "");
  const [bathrooms, setBathrooms] = useState<string>(initial?.bathrooms?.toString() ?? "");
  const [landSize, setLandSize] = useState<string>(initial?.land_size?.toString() ?? "");
  const [buildingSize, setBuildingSize] = useState<string>(
    initial?.building_size?.toString() ?? "",
  );
  const [builtUpArea, setBuiltUpArea] = useState(initial?.built_up_area ?? "");
  const [dimensions, setDimensions] = useState(initial?.dimensions ?? "");
  const [carpetArea, setCarpetArea] = useState(initial?.carpet_area ?? "");
  const [builtYear, setBuiltYear] = useState(initial?.built_year ?? "");
  const [balconyCount, setBalconyCount] = useState<string>(
    initial?.balcony_count?.toString() ?? "",
  );
  const [parkingInfo, setParkingInfo] = useState(initial?.parking_info ?? "");
  const [locationState, setLocationState] = useState(initial?.location_state ?? "");
  const [locationCity, setLocationCity] = useState(initial?.location_city ?? "");
  const [locationArea, setLocationArea] = useState(initial?.location_area ?? "");
  const [fullAddress, setFullAddress] = useState(initial?.full_address ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [images, setImages] = useState<FormImage[]>(
    initial?.images.map((i) => ({
      image_url: i.image_url,
      is_cover: i.is_cover,
      sort_order: i.sort_order,
    })) ?? [],
  );
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(
    initial?.amenities.map((a) => a.id) ?? [],
  );
  const [newAmenity, setNewAmenity] = useState("");

  function onTitleChange(v: string) {
    setTitle(v);
    if (!slugDirty) setSlug(slugify(v));
  }

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const readers = Array.from(files).map(
      (f) =>
        new Promise<string>((resolve) => {
          const r = new FileReader();
          r.onload = () => resolve(String(r.result));
          r.readAsDataURL(f);
        }),
    );
    Promise.all(readers).then((urls) => {
      setImages((prev) => {
        const next = [...prev];
        urls.forEach((url) => {
          next.push({
            image_url: url,
            is_cover: next.length === 0,
            sort_order: next.length,
          });
        });
        return next;
      });
    });
  }

  function setCover(idx: number) {
    setImages((prev) => prev.map((im, i) => ({ ...im, is_cover: i === idx })));
  }

  function removeImage(idx: number) {
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== idx).map((im, i) => ({ ...im, sort_order: i }));
      if (next.length && !next.some((im) => im.is_cover)) next[0].is_cover = true;
      return next;
    });
  }

  function moveImage(idx: number, dir: -1 | 1) {
    setImages((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next.map((im, i) => ({ ...im, sort_order: i }));
    });
  }

  function toggleAmenity(id: string) {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function handleAddAmenity() {
    if (!newAmenity.trim()) return;
    const a = addAmenity(newAmenity);
    setSelectedAmenities((prev) => (prev.includes(a.id) ? prev : [...prev, a.id]));
    setNewAmenity("");
  }

  function toNum(v: string): number | null {
    if (v === "" || v == null) return null;
    const n = Number(v);
    return isNaN(n) ? null : n;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      toast.error("Title and slug are required.");
      return;
    }
    const payload: PropertyInput = {
      title: title.trim(),
      slug: slug.trim(),
      description,
      category,
      listing_type: listingType,
      status,
      price: Number(price) || 0,
      price_currency: currency || "NGN",
      price_period: period === "none" ? null : period,
      bedrooms: toNum(bedrooms),
      bathrooms: toNum(bathrooms),
      land_size: toNum(landSize),
      building_size: toNum(buildingSize),
      built_up_area: builtUpArea || null,
      dimensions: dimensions || null,
      carpet_area: carpetArea || null,
      built_year: builtYear || null,
      balcony_count: toNum(balconyCount),
      parking_info: parkingInfo || null,
      location_state: locationState,
      location_city: locationCity,
      location_area: locationArea,
      full_address: fullAddress,
      featured,
      images: images.map((im, i) => ({ ...im, sort_order: i })),
      amenity_ids: selectedAmenities,
    };
    if (initial) {
      updateProperty(initial.id, payload);
      toast.success("Property updated.");
    } else {
      createProperty(payload);
      toast.success("Property created.");
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-8 w-full max-w-4xl rounded-2xl bg-background shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
          <h2 className="font-display text-xl font-semibold">
            {initial ? "Edit Property" : "Add Property"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-6 p-6">
          <Section title="Basics">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Title" required>
                <Input value={title} onChange={(e) => onTitleChange(e.target.value)} />
              </Field>
              <Field label="Slug" required>
                <Input
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setSlugDirty(true);
                  }}
                />
              </Field>
            </div>
            <Field label="Description">
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
              />
            </Field>
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Category">
                <Select value={category} onChange={(v) => setCategory(v as PropertyCategory)}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Listing type">
                <Select value={listingType} onChange={(v) => setListingType(v as ListingType)}>
                  {LISTING_TYPES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Status">
                <Select value={status} onChange={(v) => setStatus(v as PropertyStatus)}>
                  {STATUSES.map((c) => (
                    <option key={c} value={c}>
                      {c.replace(/_/g, " ")}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          </Section>

          <Section title="Pricing">
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Price">
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </Field>
              <Field label="Currency">
                <Input value={currency} onChange={(e) => setCurrency(e.target.value)} />
              </Field>
              <Field label="Price period">
                <Select
                  value={period}
                  onChange={(v) => setPeriod(v as PricePeriod | "none")}
                >
                  {PERIODS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          </Section>

          <Section title="Specs">
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Bedrooms">
                <Input
                  type="number"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                />
              </Field>
              <Field label="Bathrooms">
                <Input
                  type="number"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                />
              </Field>
              <Field label="Balconies">
                <Input
                  type="number"
                  value={balconyCount}
                  onChange={(e) => setBalconyCount(e.target.value)}
                />
              </Field>
              <Field label="Land size (sqm)">
                <Input
                  type="number"
                  value={landSize}
                  onChange={(e) => setLandSize(e.target.value)}
                />
              </Field>
              <Field label="Building size (sqm)">
                <Input
                  type="number"
                  value={buildingSize}
                  onChange={(e) => setBuildingSize(e.target.value)}
                />
              </Field>
              <Field label="Built-up area">
                <Input value={builtUpArea} onChange={(e) => setBuiltUpArea(e.target.value)} />
              </Field>
              <Field label="Dimensions">
                <Input value={dimensions} onChange={(e) => setDimensions(e.target.value)} />
              </Field>
              <Field label="Carpet area">
                <Input value={carpetArea} onChange={(e) => setCarpetArea(e.target.value)} />
              </Field>
              <Field label="Built year">
                <Input value={builtYear} onChange={(e) => setBuiltYear(e.target.value)} />
              </Field>
              <Field label="Parking info">
                <Input value={parkingInfo} onChange={(e) => setParkingInfo(e.target.value)} />
              </Field>
            </div>
          </Section>

          <Section title="Location">
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="State">
                <Input
                  value={locationState}
                  onChange={(e) => setLocationState(e.target.value)}
                />
              </Field>
              <Field label="City">
                <Input
                  value={locationCity}
                  onChange={(e) => setLocationCity(e.target.value)}
                />
              </Field>
              <Field label="Area">
                <Input
                  value={locationArea}
                  onChange={(e) => setLocationArea(e.target.value)}
                />
              </Field>
            </div>
            <Field label="Full address">
              <Input value={fullAddress} onChange={(e) => setFullAddress(e.target.value)} />
            </Field>
          </Section>

          <Section title="Images">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-6 py-8 text-sm text-muted-foreground hover:bg-muted/50">
              <Upload className="mb-2 size-6" />
              <span>Click to upload one or more images</span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
            </label>
            {images.length > 0 && (
              <ul className="mt-4 space-y-2">
                {images.map((im, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 rounded-lg border border-border bg-card p-2"
                  >
                    <div className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => moveImage(idx, -1)}
                        className="text-muted-foreground hover:text-foreground disabled:opacity-30"
                        disabled={idx === 0}
                        aria-label="Move up"
                      >
                        ▲
                      </button>
                      <button
                        type="button"
                        onClick={() => moveImage(idx, 1)}
                        className="text-muted-foreground hover:text-foreground disabled:opacity-30"
                        disabled={idx === images.length - 1}
                        aria-label="Move down"
                      >
                        ▼
                      </button>
                    </div>
                    <GripVertical className="size-4 text-muted-foreground" />
                    <img
                      src={im.image_url}
                      alt=""
                      className="size-14 rounded object-cover"
                    />
                    <div className="flex-1 truncate text-xs text-muted-foreground">
                      Sort {im.sort_order}
                    </div>
                    <button
                      type="button"
                      onClick={() => setCover(idx)}
                      className={
                        "rounded-full px-3 py-1 text-xs font-medium " +
                        (im.is_cover
                          ? "bg-brand text-brand-foreground"
                          : "bg-muted text-foreground hover:bg-muted/70")
                      }
                    >
                      {im.is_cover ? "Cover" : "Set cover"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="rounded-md p-2 text-destructive hover:bg-destructive/10"
                      aria-label="Remove image"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Amenities">
            <div className="flex flex-wrap gap-2">
              {amenities.map((a) => {
                const on = selectedAmenities.includes(a.id);
                return (
                  <button
                    type="button"
                    key={a.id}
                    onClick={() => toggleAmenity(a.id)}
                    className={
                      "rounded-full border px-3 py-1.5 text-xs font-medium transition " +
                      (on
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background hover:border-foreground")
                    }
                  >
                    {a.name}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex gap-2">
              <Input
                placeholder="Add a new amenity"
                value={newAmenity}
                onChange={(e) => setNewAmenity(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddAmenity();
                  }
                }}
              />
              <Button type="button" variant="outline" onClick={handleAddAmenity}>
                Add
              </Button>
            </div>
          </Section>

          <div className="flex items-center gap-2">
            <input
              id="featured"
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="size-4 rounded border-input"
            />
            <Label htmlFor="featured">Featured on homepage</Label>
          </div>

          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{initial ? "Save changes" : "Create property"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      {children}
    </div>
  );
}

function Select({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm capitalize outline-none focus:border-foreground"
    >
      {children}
    </select>
  );
}
