import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Apexsky Nigeria" },
      {
        name: "description",
        content: "How Apexsky Nigeria uses cookies on this website, and how to control them.",
      },
      { property: "og:title", content: "Cookie Policy — Apexsky Nigeria" },
    ],
  }),
  component: CookiesPage,
});

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "1. What are cookies",
    body: [
      "Cookies are small text files stored on your device when you visit a website. They help the site remember things between page visits, such as your session state.",
    ],
  },
  {
    heading: "2. Cookies we use",
    body: [
      "This website uses only essential cookies needed to keep the site working correctly — for example, to keep you signed in to the admin dashboard, and to remember basic preferences like your Properties grid/list view choice during a visit.",
      "We do not use third-party advertising or tracking cookies. If we introduce basic, anonymised analytics in the future to understand which listings and articles are useful, this policy will be updated first, and we will ask for consent where required by law.",
    ],
  },
  {
    heading: "3. How to control cookies",
    body: [
      "Most web browsers let you view, manage, and delete cookies through their settings. Since this site only uses essential cookies, blocking them may prevent parts of the site — particularly the admin dashboard — from working correctly.",
    ],
  },
  {
    heading: "4. Changes to this policy",
    body: [
      "We may update this Cookie Policy from time to time to reflect changes in the technology we use. When we make a material change, we'll update the date below.",
    ],
  },
  {
    heading: "5. Contact us",
    body: [
      "Questions about this policy? Email us at admin@apexskynigeria.com or reach us via WhatsApp through the number on our contact page.",
    ],
  },
];

function CookiesPage() {
  return (
    <>
      <PageHero
        title="Cookie Policy"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Cookie Policy" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-page max-w-3xl">
          <p className="text-sm text-muted-foreground">Last updated: 16 July 2026</p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            This Cookie Policy explains how Apexsky Nigeria uses cookies on this website, and the
            choices available to you. Please read it alongside our Privacy Policy and Terms &amp;
            Conditions.
          </p>

          <div className="mt-14 space-y-12">
            {SECTIONS.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-xl font-semibold md:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                  {section.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
