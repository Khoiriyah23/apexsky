import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, HardHat, Ship, Truck, Wrench, Package, type LucideIcon } from "lucide-react";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

type Division = {
  icon: LucideIcon;
  title: string;
  body: string;
  to: string | null;
  cta: string;
  comingSoon?: boolean;
};

const DIVISIONS: Division[] = [
  {
    icon: Building2,
    title: "Real Estate",
    body: "Buy, rent, and manage residential, commercial, and land properties across Nigeria.",
    to: "/properties",
    cta: "Explore Real Estate",
  },
  {
    icon: HardHat,
    title: "Engineering & Project Services",
    body: "Feasibility studies, design, site investigation, project management, and construction supervision.",
    to: "/engineering",
    cta: "Explore Engineering",
  },
  {
    icon: Ship,
    title: "Logistics & Freight",
    body: "Sea, air, and road freight, customs clearing, warehousing, and door-to-door delivery.",
    to: "/logistics",
    cta: "Explore Logistics",
  },
  {
    icon: Truck,
    title: "Equipment Rental",
    body: "Cranes, forklifts, generators, and heavy equipment for rent, with mobilisation and operator support.",
    to: "/equipment-rental",
    cta: "Explore Rentals",
  },
  {
    icon: Wrench,
    title: "Equipment Sales",
    body: "New and used heavy equipment for purchase, backed by warranty and delivery support.",
    to: "/equipment-sales",
    cta: "Explore Sales",
  },
  {
    icon: Package,
    title: "General Merchandise",
    body: "Procurement, supply, and other corporate solutions — coming soon.",
    to: null,
    cta: "Coming Soon",
    comingSoon: true,
  },
];

export function DivisionsGrid() {
  return (
    <section id="divisions" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-medium text-brand uppercase tracking-widest">
            What We Do
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            Six divisions, one integrated partner
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Whatever your project needs, Apexsky brings it together under one dedicated team.
          </p>
        </Reveal>

        <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map(({ icon: Icon, title, body, to, cta, comingSoon }) => (
            <RevealItem key={title}>
              {comingSoon ? (
                <div className="relative flex h-full flex-col rounded-2xl border border-dashed border-border bg-muted/30 p-6 opacity-70 md:p-7">
                  <span className="absolute right-5 top-5 rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    Coming Soon
                  </span>
                  <Icon className="size-8 text-muted-foreground" />
                  <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              ) : (
                <Link
                  to={to as string}
                  className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg md:p-7"
                >
                  <Icon className="size-8 text-brand" />
                  <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                  <span className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground">
                    {cta}
                    <span className="grid size-6 place-items-center rounded-full border border-border transition-colors group-hover:bg-foreground group-hover:text-background">
                      <ArrowUpRight className="size-3" />
                    </span>
                  </span>
                </Link>
              )}
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
