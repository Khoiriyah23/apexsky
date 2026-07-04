import { TESTIMONIALS } from "@/lib/data";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest">Testimonials</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              What clients say about working with Apexsky
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
