import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { categoryLabel, engineeringCoverImage, type EngineeringService } from "@/lib/engineering";

export function EngineeringServiceCard({ service }: { service: EngineeringService }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link
        to="/engineering/$slug"
        params={{ slug: service.slug }}
        className="absolute inset-0 z-10"
        aria-label={service.title}
      />
      <div className="aspect-[16/11] overflow-hidden bg-muted">
        {engineeringCoverImage(service) && (
          <img
            src={engineeringCoverImage(service)}
            alt={service.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <span className="w-fit rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
          {categoryLabel(service.category)}
        </span>
        <h3 className="mt-3 line-clamp-2 font-display text-lg font-semibold leading-snug md:text-xl">
          {service.title}
        </h3>
        {service.client_problem && (
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {service.client_problem}
          </p>
        )}
        <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium">
          Learn More
          <span className="grid size-5 place-items-center rounded-full border border-border">
            <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>
    </article>
  );
}
