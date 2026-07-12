import { createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { BlogCard } from "@/components/blog/BlogCard";
import { useBlogPosts } from "@/hooks/useBlog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "Field notes on Nigerian real estate: diaspora buying, land-title verification, rental yields across Lagos and Abuja, and property management.",
      },
      { property: "og:title", content: "Blog — Apexsky Nigeria" },
      {
        property: "og:description",
        content:
          "Field notes on Nigerian real estate from the Apexsky team — diaspora buying, title checks, yields, and management.",
      },
    ],
  }),
  component: Blog,
});

function Blog() {
  const { data: posts, isLoading } = useBlogPosts();

  return (
    <>
      <PageHero
        title="Blog"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />
      <section className="py-16 md:py-24">
        <div className="container-page">
          {isLoading ? (
            <div className="grid h-40 place-items-center text-muted-foreground">
              <Loader2 className="size-5 animate-spin" />
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-muted-foreground">No posts yet.</p>
          )}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
