import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/data";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-6 text-card-foreground">
      <Quote className="size-6 text-brand" />
      <blockquote className="text-base leading-relaxed text-foreground/90">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-auto border-t border-border pt-4">
        <div className="font-medium text-foreground">{testimonial.author}</div>
        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
      </figcaption>
    </figure>
  );
}
