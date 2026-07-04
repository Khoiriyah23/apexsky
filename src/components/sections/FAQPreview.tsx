import { FAQS } from "@/lib/data";
import { FAQList } from "@/components/faq/FAQItem";

export function FAQPreview() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <p className="text-sm font-medium text-brand uppercase tracking-widest">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Answers to what buyers, tenants, and landlords ask us most often.
          </p>
        </div>
        <FAQList faqs={FAQS} />
      </div>
    </section>
  );
}
