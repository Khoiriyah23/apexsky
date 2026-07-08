import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Plus, Trash2, X, Upload, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BLOG_CATEGORIES,
  createBlogPost,
  deleteBlogPost,
  deleteComment,
  slugify,
  updateBlogPost,
  useAdminBlogPosts,
  useAdminComments,
  type BlogPostInput,
} from "@/lib/admin-store";
import type { BlogCategory, BlogPost } from "@/lib/blog";

export const Route = createFileRoute("/admin/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: BlogAdmin,
});

function BlogAdmin() {
  const posts = useAdminBlogPosts();
  const comments = useAdminComments();
  const [editing, setEditing] = useState<BlogPost | "new" | null>(null);
  const [viewingComments, setViewingComments] = useState<BlogPost | null>(null);

  return (
    <AdminLayout
      title="Blog"
      description="Write posts and moderate comments."
      actions={
        <Button onClick={() => setEditing("new")} className="rounded-full">
          <Plus className="mr-1 size-4" /> Add Post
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
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-center">Comments</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {posts.map((p) => {
                const count = comments.filter((c) => c.post_id === p.id).length;
                return (
                  <tr key={p.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.cover_image_url}
                          alt=""
                          className="size-10 rounded object-cover"
                        />
                        <div>
                          <div className="font-medium">{p.title}</div>
                          <div className="text-xs text-muted-foreground">{p.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs">{p.category}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{p.date}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => setViewingComments(p)}
                        className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs hover:bg-muted/70"
                      >
                        <MessageSquare className="size-3" /> {count}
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
                              deleteBlogPost(p.id);
                              toast.success("Post deleted.");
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
                );
              })}
              {posts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                    No blog posts yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <BlogFormModal
          initial={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}

      {viewingComments && (
        <CommentsModal post={viewingComments} onClose={() => setViewingComments(null)} />
      )}
    </AdminLayout>
  );
}

function BlogFormModal({
  initial,
  onClose,
}: {
  initial: BlogPost | null;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugDirty, setSlugDirty] = useState(!!initial);
  const [cover, setCover] = useState(initial?.cover_image_url ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [category, setCategory] = useState<BlogCategory>(
    initial?.category ?? BLOG_CATEGORIES[0],
  );
  const [pullQuote, setPullQuote] = useState(initial?.pullQuote ?? "");
  const [date, setDate] = useState(
    initial?.date ??
      new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
  );

  function onTitleChange(v: string) {
    setTitle(v);
    if (!slugDirty) setSlug(slugify(v));
  }

  function onCoverUpload(f: File | undefined) {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setCover(String(r.result));
    r.readAsDataURL(f);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      toast.error("Title and slug are required.");
      return;
    }
    const payload: BlogPostInput = {
      title: title.trim(),
      slug: slug.trim(),
      cover_image_url: cover,
      excerpt,
      content,
      category,
      date,
      pullQuote: pullQuote || undefined,
    };
    if (initial) {
      updateBlogPost(initial.id, payload);
      toast.success("Post updated.");
    } else {
      createBlogPost(payload);
      toast.success("Post created.");
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-8 w-full max-w-3xl rounded-2xl bg-background shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
          <h2 className="font-display text-xl font-semibold">
            {initial ? "Edit Post" : "Add Post"}
          </h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-muted" aria-label="Close">
            <X className="size-4" />
          </button>
        </div>
        <form onSubmit={submit} className="space-y-5 p-6">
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
            <Label>Cover image</Label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/30 px-4 py-3 text-sm hover:bg-muted/50">
              {cover ? (
                <img src={cover} alt="" className="size-14 rounded object-cover" />
              ) : (
                <Upload className="size-5 text-muted-foreground" />
              )}
              <span className="text-muted-foreground">
                {cover ? "Replace cover image" : "Upload cover image"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onCoverUpload(e.target.files?.[0])}
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BlogCategory)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Excerpt</Label>
            <textarea
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Content (Markdown — paragraphs separated by blank lines)</Label>
            <textarea
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 font-mono text-sm outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Pull quote (optional)</Label>
            <Input value={pullQuote} onChange={(e) => setPullQuote(e.target.value)} />
          </div>

          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{initial ? "Save changes" : "Create post"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CommentsModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  const comments = useAdminComments().filter((c) => c.post_id === post.id);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-8 w-full max-w-2xl rounded-2xl bg-background shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold">Comments</h2>
            <p className="text-xs text-muted-foreground">{post.title}</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-muted" aria-label="Close">
            <X className="size-4" />
          </button>
        </div>
        <div className="p-6">
          {comments.length === 0 && (
            <p className="text-sm text-muted-foreground">No comments on this post.</p>
          )}
          <ul className="space-y-3">
            {comments.map((c) => (
              <li key={c.id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.email}</div>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm("Delete this comment?")) {
                        deleteComment(c.id);
                        toast.success("Comment deleted.");
                      }
                    }}
                    className="rounded-md p-2 text-destructive hover:bg-destructive/10"
                    aria-label="Delete"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <p className="mt-2 text-sm">{c.message}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {new Date(c.created_at).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
