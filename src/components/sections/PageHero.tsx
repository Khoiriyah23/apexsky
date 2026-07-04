import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  title,
  image,
  breadcrumb,
}: {
  title: string;
  image: string;
  breadcrumb: { label: string; to?: string }[];
}) {
  return (
    <section className="surface-ink relative isolate overflow-hidden">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full object-cover opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

      <div className="container-page flex min-h-[380px] flex-col justify-end pt-32 pb-14 md:min-h-[460px] md:pb-20">
        <h1 className="font-display text-5xl leading-[1] font-semibold text-ink-foreground md:text-7xl">
          {title}
        </h1>
        <nav className="mt-5 flex items-center gap-1.5 text-sm text-ink-foreground/70">
          {breadcrumb.map((b, i) => (
            <span key={b.label} className="inline-flex items-center gap-1.5">
              {b.to ? (
                <Link to={b.to} className="hover:text-ink-foreground">
                  {b.label}
                </Link>
              ) : (
                <span className="text-ink-foreground">{b.label}</span>
              )}
              {i < breadcrumb.length - 1 && <ChevronRight className="size-3.5" />}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
