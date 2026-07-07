import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="absolute inset-0 z-10"
        aria-label={post.title}
      />
      <div className="aspect-[16/11] overflow-hidden">
        <img
          src={post.cover_image_url}
          alt={post.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="rounded-full bg-muted px-2.5 py-1 font-medium text-foreground">
            {post.category}
          </span>
          <span>{post.date}</span>
        </div>
        <h3 className="mt-3 line-clamp-2 font-display text-lg font-semibold leading-snug md:text-xl">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
        <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium">
          Read More
          <span className="grid size-5 place-items-center rounded-full border border-border">
            <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>
    </article>
  );
}
