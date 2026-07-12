import type { BlogPost } from "@/lib/blog";

type BlogPostRow = {
  id: string;
  title: string;
  slug: string;
  cover_image_url: string | null;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  created_at: string;
};

export function mapBlogPostRow(row: BlogPostRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    cover_image_url: row.cover_image_url ?? "",
    excerpt: row.excerpt ?? "",
    content: row.content ?? "",
    category: (row.category ?? "Market Trends") as BlogPost["category"],
    date: new Date(row.created_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };
}