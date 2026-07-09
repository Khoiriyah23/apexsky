import { TESTIMONIALS } from "@/lib/data";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest">Testimonials</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              What clients say about working with Apexsky
            </h2>
          </div>
        </Reveal>
        <RevealStagger className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <RevealItem key={t.id}>
              <TestimonialCard testimonial={t} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
