import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Plus, Star, Trash2, X, Upload, Loader2, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { slugify } from "@/lib/admin-store";
import { uploadImage } from "@/lib/upload-image";
import {
  useEquipmentList,
  useCreateEquipment,
  useUpdateEquipment,
  useDeleteEquipment,
} from "@/hooks/useEquipment";
import {
  EQUIPMENT_CATEGORIES,
  EQUIPMENT_STATUS_LABEL,
  EQUIPMENT_CONDITION_LABEL,
  categoryLabel,
  type Equipment,
  type EquipmentCategory,
  type EquipmentListingType,
  type EquipmentStatus,
  type EquipmentCondition,
} from "@/lib/equipment";

export const Route = createFileRoute("/admin/equipment")({
  head: () => ({
    meta: [
      { title: "Equipment — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EquipmentAdmin,
});

function EquipmentAdmin() {
  const { data: equipmentList, isLoading } = useEquipmentList();
  const deleteEquipment = useDeleteEquipment();
  const [editing, setEditing] = useState<Equipment | "new" | null>(null);

  const list = equipmentList ?? [];

  return (
    <AdminLayout
      title="Equipment"
      description="Manage the Equipment Rental & Sales catalogue."
      actions={
        <Button onClick={() => setEditing("new")} className="rounded-full">
          <Plus className="mr-1 size-4" /> Add Equipment
        </Button>
      }
    >
      {isLoading ? (
        <div className="grid h-40 place-items-center text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Listing</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-center">Featured</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {list.map((eq) => (
                  <tr key={eq.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {eq.cover_image_url && (
                          <img
                            src={eq.cover_image_url}
                            alt=""
                            className="size-10 rounded object-cover"
                          />
                        )}
                        <div>
                          <div className="font-medium">{eq.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {eq.reference_number} · {eq.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs">{categoryLabel(eq.category)}</td>
                    <td className="px-4 py-3 text-xs capitalize">{eq.listing_type}</td>
                    <td className="px-4 py-3 text-xs">{EQUIPMENT_STATUS_LABEL[eq.status]}</td>
                    <td className="px-4 py-3 text-center">
                      <Star
                        className={
                          "mx-auto size-4 " +
                          (eq.featured ? "fill-brand text-brand" : "text-muted-foreground")
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => setEditing(eq)}
                          className="rounded-md p-2 hover:bg-muted"
                          aria-label="Edit"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${eq.name}"?`)) {
                              deleteEquipment.mutate(eq.id, {
                                onSuccess: () => toast.success("Equipment deleted."),
                                onError: () => toast.error("Failed to delete equipment."),
                              });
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
                {list.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                      No equipment yet. Click "Add Equipment" to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {editing && (
        <EquipmentFormModal
          initial={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </AdminLayout>
  );
}

type FormImage = {
  image_url: string;
  is_cover: boolean;
  sort_order: number;
  file?: File;
};

function EquipmentFormModal({
  initial,
  onClose,
}: {
  initial: Equipment | null;
  onClose: () => void;
}) {
  const createEquipment = useCreateEquipment();
  const updateEquipment = useUpdateEquipment();

  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugDirty, setSlugDirty] = useState(!!initial);
  const [category, setCategory] = useState<EquipmentCategory>(initial?.category ?? "crane");
  const [listingType, setListingType] = useState<EquipmentListingType>(
    initial?.listing_type ?? "rental",
  );
  const [status, setStatus] = useState<EquipmentStatus>(initial?.status ?? "available");
  const [condition, setCondition] = useState<EquipmentCondition | "">(initial?.condition ?? "");
  const [model, setModel] = useState(initial?.model ?? "");
  const [capacity, setCapacity] = useState(initial?.capacity ?? "");
  const [specifications, setSpecifications] = useState(initial?.specifications ?? "");
  const [locationState, setLocationState] = useState(initial?.location_state ?? "");
  const [locationCity, setLocationCity] = useState(initial?.location_city ?? "");
  const [rentalPeriodOptions, setRentalPeriodOptions] = useState(
    initial?.rental_period_options ?? "",
  );
  const [operatorAvailable, setOperatorAvailable] = useState(
    initial?.operator_available ?? false,
  );
  const [mobilisationInfo, setMobilisationInfo] = useState(initial?.mobilisation_info ?? "");
  const [warrantyInfo, setWarrantyInfo] = useState(initial?.warranty_info ?? "");
  const [deliveryInfo, setDeliveryInfo] = useState(initial?.delivery_info ?? "");
  const [installationInfo, setInstallationInfo] = useState(initial?.installation_info ?? "");
  const [afterSalesSupport, setAfterSalesSupport] = useState(
    initial?.after_sales_support ?? "",
  );
  const [description, setDescription] = useState(initial?.description ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [images, setImages] = useState<FormImage[]>(
    initial?.images.map((i) => ({
      image_url: i.image_url,
      is_cover: i.is_cover,
      sort_order: i.sort_order,
    })) ?? [],
  );
  const [saving, setSaving] = useState(false);

  function onNameChange(v: string) {
    setName(v);
    if (!slugDirty) setSlug(slugify(v));
  }

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const picked = Array.from(files);
    setImages((prev) => {
      const next = [...prev];
      picked.forEach((file) => {
        next.push({
          image_url: URL.createObjectURL(file),
          is_cover: next.length === 0,
          sort_order: next.length,
          file,
        });
      });
      return next;
    });
  }

  function removeImage(idx: number) {
    setImages((prev) =>
      prev
        .filter((_, i) => i !== idx)
        .map((im, i) => ({ ...im, sort_order: i, is_cover: i === 0 })),
    );
  }

  function moveImage(idx: number, dir: -1 | 1) {
    setImages((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next.map((im, i) => ({ ...im, sort_order: i, is_cover: i === 0 }));
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) {
      toast.error("Name and slug are required.");
      return;
    }
    setSaving(true);
    try {
      const uploadedImages = await Promise.all(
        images.map(async (im, idx) => {
          const url = im.file ? await uploadImage(im.file, "equipment") : im.image_url;
          return { image_url: url, is_cover: idx === 0, sort_order: idx };
        }),
      );

      const basePayload = {
        name: name.trim(),
        slug: slug.trim(),
        category,
        listing_type: listingType,
        status,
        condition: condition || null,
        model: model || null,
        capacity: capacity || null,
        specifications: specifications || null,
        location_state: locationState || null,
        location_city: locationCity || null,
        rental_period_options: rentalPeriodOptions || null,
        operator_available: operatorAvailable,
        mobilisation_info: mobilisationInfo || null,
        warranty_info: warrantyInfo || null,
        delivery_info: deliveryInfo || null,
        installation_info: installationInfo || null,
        after_sales_support: afterSalesSupport || null,
        description: description || null,
        cover_image_url: uploadedImages[0]?.image_url ?? null,
        featured,
        images: uploadedImages,
      };

      if (initial) {
        await updateEquipment.mutateAsync({ id: initial.id, ...basePayload });
        toast.success("Equipment updated.");
      } else {
        await createEquipment.mutateAsync(basePayload);
        toast.success("Equipment created.");
      }
      onClose();
    } catch (err: any) {
      console.error("Equipment save failed:", err);
      toast.error(err?.message || "Failed to save equipment.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-8 w-full max-w-3xl rounded-2xl bg-background shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
          <h2 className="font-display text-xl font-semibold">
            {initial ? "Edit Equipment" : "Add Equipment"}
          </h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-muted" aria-label="Close">
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-6 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Name *</Label>
              <Input value={name} onChange={(e) => onNameChange(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Slug *</Label>
              <Input
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setSlugDirty(true);
                }}
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EquipmentCategory)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
              >
                {EQUIPMENT_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Listing Type</Label>
              <select
                value={listingType}
                onChange={(e) => setListingType(e.target.value as EquipmentListingType)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
              >
                <option value="rental">Rental</option>
                <option value="sale">Sale</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as EquipmentStatus)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
              >
                {Object.entries(EQUIPMENT_STATUS_LABEL).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Condition</Label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as EquipmentCondition | "")}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
              >
                <option value="">— Not set —</option>
                {Object.entries(EQUIPMENT_CONDITION_LABEL).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">Mainly relevant for Sale listings.</p>
            </div>
            <div className="space-y-1.5">
              <Label>Model</Label>
              <Input value={model} onChange={(e) => setModel(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Capacity</Label>
              <Input value={capacity} onChange={(e) => setCapacity(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Location State</Label>
              <Input value={locationState} onChange={(e) => setLocationState(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Location City</Label>
              <Input value={locationCity} onChange={(e) => setLocationCity(e.target.value)} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Specifications</Label>
            <textarea
              rows={3}
              value={specifications}
              onChange={(e) => setSpecifications(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Rental Period Options</Label>
            <Input
              value={rentalPeriodOptions}
              onChange={(e) => setRentalPeriodOptions(e.target.value)}
              placeholder="e.g. Daily, weekly, or monthly rates available"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              id="operator_available"
              type="checkbox"
              checked={operatorAvailable}
              onChange={(e) => setOperatorAvailable(e.target.checked)}
              className="size-4 rounded border-input"
            />
            <Label htmlFor="operator_available">Operator available</Label>
          </div>

          <div className="space-y-1.5">
            <Label>Mobilisation Info</Label>
            <textarea
              rows={2}
              value={mobilisationInfo}
              onChange={(e) => setMobilisationInfo(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <details className="rounded-xl border border-border p-4">
            <summary className="cursor-pointer text-sm font-medium text-muted-foreground">
              Sale-only fields (warranty, delivery, installation, after-sales)
            </summary>
            <div className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <Label>Warranty Info</Label>
                <Input value={warrantyInfo} onChange={(e) => setWarrantyInfo(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Delivery Info</Label>
                <Input value={deliveryInfo} onChange={(e) => setDeliveryInfo(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Installation Info</Label>
                <Input
                  value={installationInfo}
                  onChange={(e) => setInstallationInfo(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>After-Sales Support</Label>
                <Input
                  value={afterSalesSupport}
                  onChange={(e) => setAfterSalesSupport(e.target.value)}
                />
              </div>
            </div>
          </details>

          <div className="space-y-1.5">
            <Label>Description</Label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <section>
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Images
            </h3>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-6 py-8 text-sm text-muted-foreground hover:bg-muted/50">
              <Upload className="mb-2 size-6" />
              <span>Click to upload one or more images</span>
              <span className="mt-1 text-xs">First image becomes the cover photo</span>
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
                    <img src={im.image_url} alt="" className="size-14 rounded object-cover" />
                    <div className="flex-1 truncate text-xs text-muted-foreground">
                      {idx === 0 ? "Cover" : `Sort ${im.sort_order}`} ·{" "}
                      {im.file ? "Pending upload" : "Uploaded"}
                    </div>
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
          </section>

          <div className="flex items-center gap-2">
            <input
              id="featured"
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="size-4 rounded border-input"
            />
            <Label htmlFor="featured">Featured</Label>
          </div>

          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
              {initial ? "Save changes" : "Create equipment"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
