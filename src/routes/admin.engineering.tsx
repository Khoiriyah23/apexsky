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
  useCreateEngineeringService,
  useDeleteEngineeringService,
  useEngineeringServices,
  useUpdateEngineeringService,
  type EngineeringServiceInput,
} from "@/hooks/useEngineeringServices";
import { ENGINEERING_CATEGORIES, categoryLabel, type EngineeringCategory, type EngineeringService } from "@/lib/engineering";

export const Route = createFileRoute("/admin/engineering")({
  head: () => ({
    meta: [
      { title: "Engineering Services — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EngineeringAdmin,
});

function EngineeringAdmin() {
  const { data: services, isLoading } = useEngineeringServices();
  const deleteService = useDeleteEngineeringService();
  const [editing, setEditing] = useState<EngineeringService | "new" | null>(null);

  const list = services ?? [];

  return (
    <AdminLayout
      title="Engineering Services"
      description="Manage the Engineering & Project Services catalogue."
      actions={
        <Button onClick={() => setEditing("new")} className="rounded-full">
          <Plus className="mr-1 size-4" /> Add Service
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
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-center">Featured</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {list.map((s) => (
                  <tr key={s.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {s.cover_image_url && (
                          <img
                            src={s.cover_image_url}
                            alt=""
                            className="size-10 rounded object-cover"
                          />
                        )}
                        <div>
                          <div className="font-medium">{s.title}</div>
                          <div className="text-xs text-muted-foreground">{s.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs">{categoryLabel(s.category)}</td>
                    <td className="px-4 py-3 text-center">
                      <Star
                        className={
                          "mx-auto size-4 " +
                          (s.featured ? "fill-brand text-brand" : "text-muted-foreground")
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => setEditing(s)}
                          className="rounded-md p-2 hover:bg-muted"
                          aria-label="Edit"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${s.title}"?`)) {
                              deleteService.mutate(s.id, {
                                onSuccess: () => toast.success("Service deleted."),
                                onError: () => toast.error("Failed to delete service."),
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
                    <td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">
                      No services yet. Click "Add Service" to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {editing && (
        <ServiceFormModal
          initial={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </AdminLayout>
  );
}

type FormImage = {
  image_url: string;
  caption: string | null;
  sort_order: number;
  file?: File;
};

function ServiceFormModal({
  initial,
  onClose,
}: {
  initial: EngineeringService | null;
  onClose: () => void;
}) {
  const createService = useCreateEngineeringService();
  const updateService = useUpdateEngineeringService();

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugDirty, setSlugDirty] = useState(!!initial);
  const [category, setCategory] = useState<EngineeringCategory>(
    initial?.category ?? "feasibility",
  );
  const [clientProblem, setClientProblem] = useState(initial?.client_problem ?? "");
  const [scope, setScope] = useState(initial?.scope ?? "");
  const [process, setProcess] = useState(initial?.process ?? "");
  const [deliverables, setDeliverables] = useState(initial?.deliverables ?? "");
  const [suitableFor, setSuitableFor] = useState(initial?.suitable_for ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [images, setImages] = useState<FormImage[]>(
    initial?.images.map((i) => ({
      image_url: i.image_url,
      caption: i.caption,
      sort_order: i.sort_order,
    })) ?? [],
  );
  const [saving, setSaving] = useState(false);

  function onTitleChange(v: string) {
    setTitle(v);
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
          caption: null,
          sort_order: next.length,
          file,
        });
      });
      return next;
    });
  }

  function removeImage(idx: number) {
    setImages((prev) =>
      prev.filter((_, i) => i !== idx).map((im, i) => ({ ...im, sort_order: i })),
    );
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

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      toast.error("Title and slug are required.");
      return;
    }
    setSaving(true);
    try {
      const uploadedImages = await Promise.all(
        images.map(async (im, idx) => {
          const url = im.file ? await uploadImage(im.file, "engineering") : im.image_url;
          return { image_url: url, caption: im.caption, sort_order: idx };
        }),
      );

      const payload: EngineeringServiceInput = {
        title: title.trim(),
        slug: slug.trim(),
        category,
        client_problem: clientProblem || null,
        scope: scope || null,
        process: process || null,
        deliverables: deliverables || null,
        suitable_for: suitableFor || null,
        cover_image_url: uploadedImages[0]?.image_url ?? null,
        featured,
        images: uploadedImages,
      };

      if (initial) {
        await updateService.mutateAsync({ id: initial.id, input: payload });
        toast.success("Service updated.");
      } else {
        await createService.mutateAsync(payload);
        toast.success("Service created.");
      }
      onClose();
    } catch (err: any) {
      console.error("Service save failed:", err);
      toast.error(err?.message || "Failed to save service.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-8 w-full max-w-3xl rounded-2xl bg-background shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
          <h2 className="font-display text-xl font-semibold">
            {initial ? "Edit Service" : "Add Service"}
          </h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-muted" aria-label="Close">
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-6 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Title *</Label>
              <Input value={title} onChange={(e) => onTitleChange(e.target.value)} />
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

          <div className="space-y-1.5">
            <Label>Category</Label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as EngineeringCategory)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
            >
              {ENGINEERING_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label>The problem this solves</Label>
            <textarea
              rows={3}
              value={clientProblem}
              onChange={(e) => setClientProblem(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Scope of work</Label>
            <textarea
              rows={3}
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Our process</Label>
            <textarea
              rows={3}
              value={process}
              onChange={(e) => setProcess(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Deliverables</Label>
            <textarea
              rows={3}
              value={deliverables}
              onChange={(e) => setDeliverables(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Suitable for</Label>
            <textarea
              rows={2}
              value={suitableFor}
              onChange={(e) => setSuitableFor(e.target.value)}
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
              {initial ? "Save changes" : "Create service"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
