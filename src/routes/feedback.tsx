import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ComplaintForm } from "@/components/feedback/ComplaintForm";

export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Feedback & Complaints — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "Share feedback, a suggestion, or raise a concern with the Apexsky Nigeria team.",
      },
    ],
  }),
  component: FeedbackPage,
});

function FeedbackPage() {
  return (
    <>
      <PageHero
        title="Feedback & Complaints"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Feedback & Complaints" }]}
      />
      <section className="py-16 md:py-24">
        <div className="container-page max-w-2xl">
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
            We take all feedback seriously, whether it's a compliment, a suggestion, or a
            complaint. Fill out the form below and our team will review it and follow up where
            needed.
          </p>
          <ComplaintForm />
        </div>
      </section>
    </>
  );
}
