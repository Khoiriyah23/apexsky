import { ShieldCheck, Globe2, MapPinned, Handshake } from "lucide-react";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Verified & compliant",
    body: "From property titles to equipment documentation, every engagement is handled with full diligence and compliance.",
  },
  {
    icon: Globe2,
    title: "Diaspora-friendly",
    body: "Virtual consultations, remote signing, and coordination for clients across Nigeria and abroad.",
  },
  {
    icon: MapPinned,
    title: "Statewide reach",
    body: "Active in Lagos, Abuja, Port Harcourt, Ibadan, Enugu and beyond — across every division.",
  },
  {
    icon: Handshake,
    title: "One point of contact",
    body: "One dedicated team from first enquiry to delivery — whichever division you need.",
  },
];

export function BenefitsSection({ heading = "The Apexsky Advantage" }: { heading?: string }) {
  return (
    <section className="border-y border-border bg-secondary/40 py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-brand uppercase tracking-widest">Benefits</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">{heading}</h2>
          <p className="mt-4 text-base text-muted-foreground">
            A single, senior team handling real estate, engineering, logistics, and equipment —
            for local clients and Nigerians abroad.
          </p>
        </Reveal>
        <RevealStagger className="grid gap-8 md:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, body }, i) => (
            <RevealItem key={title} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl font-semibold text-brand tabular-nums">
                  0{i + 1}
                </span>
                <Icon className="size-5 text-muted-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
