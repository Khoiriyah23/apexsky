import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { BlogCard } from "@/components/blog/BlogCard";
import { BLOG_POSTS } from "@/lib/blog";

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
  return (
    <>
      <PageHero
        title="Blog"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
