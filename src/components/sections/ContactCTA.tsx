import { ContactForm } from "@/components/contact/ContactForm";

export function ContactCTA() {
  return (
    <section className="surface-ink py-20 md:py-28">
      <div className="container-page grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="max-w-md">
          <h2 className="font-display text-3xl leading-[1.05] font-semibold md:text-5xl">
            Still not sure where to start? Reach us and we'll take it from there.
          </h2>
          <p className="mt-5 text-base text-ink-foreground/70">
            Share a few details about what you're looking for — a home in Lekki, an office in
            Abuja, a plot to invest in — and we'll shortlist options for you within 24 hours.
          </p>
        </div>
        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
