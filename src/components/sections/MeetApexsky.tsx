import { ArrowUpRight } from "lucide-react";
import office from "@/assets/apexsky-office.jpg";
import { whatsappUrl } from "@/lib/whatsapp";

export function MeetApexsky() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="mb-12 max-w-xl">
          <p className="text-sm font-medium text-brand uppercase tracking-widest">Meet Apexsky</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            One team. One point of contact. Every property.
          </h2>
        </div>

        <div className="grid gap-10 rounded-3xl border border-border bg-card p-6 md:grid-cols-[1fr_1.2fr] md:gap-14 md:p-10">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={office}
              alt="Apexsky Nigeria office"
              loading="lazy"
              width={1200}
              height={1200}
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="font-display text-2xl font-semibold md:text-3xl">
              Apexsky Nigeria
            </h3>
            <p className="mt-2 text-sm font-medium text-brand">
              Real estate agency & property management
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Apexsky is a Nigerian real estate agency and property management firm serving buyers,
              tenants, landlords, and investors — statewide. We work with a single, senior team so
              you talk to the same people from your first enquiry to the day you get keys or your
              first rent transfer. No handoffs, no roster of agents chasing commissions — just one
              partner handling residential, commercial, and land across Nigeria for local clients
              and the diaspora.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl(
                  "Hello Apexsky, I'd like to speak with someone about a property.",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-medium text-whatsapp-foreground transition-opacity hover:opacity-90"
              >
                Chat on WhatsApp
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href="mailto:hello@apexskyng.com"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:bg-muted"
              >
                hello@apexskyng.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
