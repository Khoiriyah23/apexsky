import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { getPostBySlug, BLOG_POSTS } from "@/lib/blog";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { CommentForm } from "@/components/blog/CommentForm";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Post not found — Apexsky Nigeria" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — Apexsky Nigeria` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:image", content: post.cover },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: BlogDetail,
  notFoundComponent: PostNotFound,
  errorComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-muted-foreground">Please refresh, or head back to the blog.</p>
    </div>
  ),
});

interface Comment {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

function BlogDetail() {
  const { post } = Route.useLoaderData();
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const { data, error } = await supabase
        .from("blog_comments")
        .select("id, name, message, created_at")
        .eq("post_slug", post.slug)
        .order("created_at", { ascending: false });
      if (!cancelled && !error && data) setComments(data as Comment[]);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [post.slug]);

  async function refresh() {
    const { data } = await supabase
      .from("blog_comments")
      .select("id, name, message, created_at")
      .eq("post_slug", post.slug)
      .order("created_at", { ascending: false });
    if (data) setComments(data as Comment[]);
  }

  return (
    <>
      <article className="pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="container-page">
          <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link to="/blog" className="hover:text-foreground">
              Blog
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="line-clamp-1 text-foreground">{post.title}</span>
          </nav>

          <div className="overflow-hidden rounded-3xl">
            <img
              src={post.cover}
              alt={post.title}
              className="aspect-[16/7] w-full object-cover"
            />
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="rounded-full bg-muted px-2.5 py-1 font-medium text-foreground">
                  {post.category}
                </span>
                <span>{post.date}</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">
                {post.title}
              </h1>

              <div className="mt-8 grid gap-6 text-base leading-relaxed text-muted-foreground">
                {post.content.slice(0, 3).map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
                {post.pullQuote && (
                  <blockquote className="border-l-4 border-foreground bg-muted/60 p-6 text-base font-medium leading-relaxed text-foreground">
                    {post.pullQuote}
                  </blockquote>
                )}
                {post.content.slice(3).map((p: string, i: number) => (
                  <p key={i + 3}>{p}</p>
                ))}
              </div>

              {/* Comments */}
              <section className="mt-16">
                <h2 className="font-display text-2xl font-semibold">
                  {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
                </h2>
                <ul className="mt-6 grid gap-6">
                  {comments.map((c) => (
                    <li key={c.id} className="border-b border-border pb-6 last:border-b-0">
                      <div className="flex items-center gap-3">
                        <div className="grid size-10 place-items-center rounded-full bg-muted text-sm font-semibold">
                          {c.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{c.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(c.created_at).toLocaleDateString(undefined, {
                              month: "short",
                              day: "2-digit",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {c.message}
                      </p>
                    </li>
                  ))}
                  {comments.length === 0 && (
                    <li className="text-sm text-muted-foreground">
                      Be the first to leave a comment.
                    </li>
                  )}
                </ul>
              </section>

              {/* Leave a Reply */}
              <section className="mt-12">
                <h2 className="font-display text-2xl font-semibold">Leave a Reply</h2>
                <div className="mt-6">
                  <CommentForm
                    postSlug={post.slug}
                    postTitle={post.title}
                    onPosted={refresh}
                  />
                </div>
              </section>
            </div>

            <BlogSidebar currentSlug={post.slug} />
          </div>
        </div>
      </article>

      <ContactCTA />
    </>
  );
}

function PostNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Post not found</h1>
      <p className="mt-3 text-muted-foreground">
        That article may have moved. Head back to the blog to browse the latest.
      </p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background"
      >
        Back to blog
      </Link>
      <div className="mt-4 text-xs text-muted-foreground">
        {BLOG_POSTS.length} posts available.
      </div>
    </div>
  );
}
