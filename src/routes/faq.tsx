import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FAQList } from "@/components/faq/FAQItem";
import type { FAQ } from "@/lib/data";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "Answers to common questions about buying, renting, and managing property with Apexsky Nigeria — for local and diaspora clients.",
      },
      { property: "og:title", content: "FAQ — Apexsky Nigeria" },
      {
        property: "og:description",
        content:
          "How Apexsky handles listings, title verification, diaspora purchases, and property management across Nigeria.",
      },
    ],
  }),
  component: FAQPage,
});

const FAQ_GROUPS: { heading: string; items: FAQ[] }[] = [
  {
    heading: "Getting started",
    items: [
      {
        id: "g1",
        question: "Which locations do you cover across Nigeria?",
        answer:
          "We operate statewide, with active listings and on-the-ground teams in Lagos, Abuja, Port Harcourt, Ibadan, and Enugu. For other states, we source on request through a vetted partner network, so we can support you whether the property is in Lekki, Asaba, Kano, or Uyo.",
      },
      {
        id: "g2",
        question: "What types of properties does Apexsky handle?",
        answer:
          "Residential (homes, duplexes, terraces, apartments — for sale or rent), commercial (offices, retail, warehouses, mixed-use), and land (titled plots and estate parcels). Every listing is pre-screened before it reaches you.",
      },
      {
        id: "g3",
        question: "How do I inquire about a listing?",
        answer:
          "Every property page has an inquiry form and a WhatsApp button. Submitting the form saves your details securely and opens WhatsApp with a pre-filled message referencing the exact property, so our team can respond immediately with pricing, availability, and next steps.",
      },
    ],
  },
  {
    heading: "Buying, renting & land",
    items: [
      {
        id: "b1",
        question: "What happens after I submit an inquiry?",
        answer:
          "A senior team member — the same person you'll speak to throughout — reviews your inquiry within a few working hours and reaches out on WhatsApp, email, or a phone call, whichever you prefer. We confirm your requirements, share additional media or documents, and arrange an inspection (physical or virtual) at a time that suits you.",
      },
      {
        id: "b2",
        question: "Do you verify property titles before listing?",
        answer:
          "Yes. Every property we list is pre-screened for title authenticity — C of O, Governor's Consent, Deed of Assignment, or Excision, as applicable — before it appears on the site. On serious offers we also coordinate an independent legal review so you have full documentation before any payment.",
      },
      {
        id: "b3",
        question: "How is payment handled for a purchase or rent?",
        answer:
          "Payments always go directly to the vendor or landlord through their bank, never to a private wallet or an intermediary. We issue a formal offer letter, receipt schedule, and — where applicable — a Deed of Assignment or Tenancy Agreement executed through a solicitor. You never send funds based on a WhatsApp message alone.",
      },
    ],
  },
  {
    heading: "Diaspora clients",
    items: [
      {
        id: "d1",
        question: "Can I buy from abroad as a diaspora client?",
        answer:
          "Yes — this is a large part of what we do. We provide walkthrough videos, live video inspections, verified title checks, lawyer coordination, and remote signing so you can transact securely from the UK, US, Canada, or anywhere else. Most of our diaspora clients only travel for handover.",
      },
      {
        id: "d2",
        question: "How do you protect diaspora clients from fraud?",
        answer:
          "Every property is title-verified before listing, funds move only to verified vendor bank accounts, all agreements are executed through a solicitor, and you receive a documented paper trail (offer letter, receipts, deed) at every step. You'll always speak to the same senior team member — no roster of agents, no handoffs.",
      },
    ],
  },
  {
    heading: "Property management",
    items: [
      {
        id: "m1",
        question: "Do you manage rental properties long-term?",
        answer:
          "Yes. Our management service covers tenant sourcing and vetting, rent collection, routine and emergency maintenance, statutory compliance (LUC, tenement, service charges), and quarterly performance reports. It's designed for landlords — especially diaspora landlords — who want the property to run without daily involvement.",
      },
      {
        id: "m2",
        question: "How are management fees structured?",
        answer:
          "Fees are a transparent percentage of collected rent, agreed in writing before we take over the property. There are no hidden charges — any maintenance expense is quoted and approved by you before work begins.",
      },
    ],
  },
];

function FAQPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "FAQ" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-page max-w-4xl">
          <div className="mb-14 max-w-2xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest">
              Answers
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              What buyers, tenants, and landlords ask us most.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Can't find your question below? Send us a message and we'll come
              back to you the same working day.
            </p>
          </div>

          <div className="space-y-14">
            {FAQ_GROUPS.map((group) => (
              <div key={group.heading}>
                <h3 className="mb-4 font-display text-xl font-semibold">
                  {group.heading}
                </h3>
                <FAQList faqs={group.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
