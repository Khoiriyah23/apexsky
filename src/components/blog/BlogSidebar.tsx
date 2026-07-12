import { Link } from "@tanstack/react-router";
import { BLOG_CATEGORIES, type BlogPost } from "@/lib/blog";
import { useBlogPosts } from "@/hooks/useBlog";

export function BlogSidebar({ currentSlug }: { currentSlug?: string }) {
  const { data: posts } = useBlogPosts();
  const latest = (posts ?? []).filter((p) => p.slug !== currentSlug).slice(0, 3);

  return (
    <aside className="grid gap-8">
      <section>
        <h3 className="font-display text-lg font-semibold">Latest Posts</h3>
        <ul className="mt-4 grid gap-4">
          {latest.map((p) => (
            <LatestItem key={p.slug} post={p} />
          ))}
          {latest.length === 0 && (
            <li className="text-sm text-muted-foreground">No other posts yet.</li>
          )}
        </ul>
      </section>

      <section>
        <h3 className="font-display text-lg font-semibold">Categories</h3>
        <ul className="mt-4 grid gap-1 border-t border-border">
          {BLOG_CATEGORIES.map((c) => (
            <li key={c} className="border-b border-border py-3 text-sm text-muted-foreground">
              {c}
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

function LatestItem({ post }: { post: BlogPost }) {
  return (
    <li>
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="group flex items-start gap-3"
      >
        <img
          src={post.cover_image_url}
          alt=""
          loading="lazy"
          className="size-16 shrink-0 rounded-lg object-cover"
        />
        <div className="min-w-0">
          <p className="line-clamp-2 text-sm font-medium leading-snug group-hover:text-brand">
            {post.title}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{post.date}</p>
        </div>
      </Link>
    </li>
  );
}
