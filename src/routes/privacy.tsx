import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "How Apexsky Nigeria collects, uses, and protects the personal information of visitors, buyers, tenants, and landlords.",
      },
      { property: "og:title", content: "Privacy Policy — Apexsky Nigeria" },
      {
        property: "og:description",
        content:
          "Our plain-English privacy policy covering inquiry data, WhatsApp contact, storage, and your rights.",
      },
    ],
  }),
  component: PrivacyPage,
});

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "1. Who we are",
    body: [
      "Apexsky Nigeria (\"Apexsky\", \"we\", \"our\", \"us\") is a real estate agency and property management company operating across Nigeria, serving local clients and the Nigerian diaspora. This policy explains how we handle information you share with us through this website, WhatsApp, email, or in person.",
    ],
  },
  {
    heading: "2. Information we collect",
    body: [
      "We only collect the information we need to respond to you and help with a property. That typically includes:",
      "• Your name, phone number, and email address, submitted through our contact form, property inquiry form, or blog comment form.",
      "• The message you send us, including the property you're asking about and any preferences you share (budget, location, timeline).",
      "• For landlords and clients who engage our management or transaction services, additional documents required by law — such as a means of identification, proof of address, or property title documents.",
      "We do not knowingly collect information from anyone under 18, and we do not ask for bank card details on this website.",
    ],
  },
  {
    heading: "3. How we use your information",
    body: [
      "We use your information to:",
      "• Respond to your inquiry about a listing, service, or general question — usually by WhatsApp, phone call, or email.",
      "• Arrange inspections (physical or virtual) and share additional media or documents.",
      "• Prepare offer letters, tenancy agreements, deeds, and other transaction paperwork with our solicitors.",
      "• Deliver ongoing management services to landlords (tenant management, rent collection, maintenance coordination, reporting).",
      "• Keep records required by Nigerian law, including tax and anti-money-laundering obligations.",
      "We do not use your information for automated advertising profiling and we do not send bulk marketing messages without your consent.",
    ],
  },
  {
    heading: "4. WhatsApp and third-party communication",
    body: [
      "Inquiry buttons on this site open WhatsApp with a pre-filled message referencing the property. Once you send that message, your conversation with our team takes place on WhatsApp and is subject to WhatsApp's own privacy terms. We only use WhatsApp for direct client communication — never for broadcast lists you have not opted into.",
    ],
  },
  {
    heading: "5. How your information is stored",
    body: [
      "Inquiry, contact, and blog comment submissions are stored securely in our managed database, hosted on a reputable cloud infrastructure provider with encryption in transit and at rest. Access is limited to Apexsky team members who need it to serve you. Transaction paperwork is stored in our internal document system and, where required, filed with the relevant government registry.",
    ],
  },
  {
    heading: "6. Sharing your information",
    body: [
      "We do not sell your personal information. We share it only with parties directly involved in serving your request, for example:",
      "• The solicitor handling your transaction.",
      "• The vendor, landlord, or tenant on the other side of a transaction you're pursuing.",
      "• Government agencies where a filing is required by law (e.g. Land Registry, tax authorities).",
      "• Our infrastructure providers (secure hosting, email), strictly to operate our services.",
      "We require anyone we share your information with to keep it confidential and use it only for the agreed purpose.",
    ],
  },
  {
    heading: "7. Cookies and analytics",
    body: [
      "This website uses only the essential cookies needed to keep the site working and the session stable. We do not run third-party advertising trackers. If we introduce basic, anonymised analytics in the future to understand which listings and articles are useful, this policy will be updated first.",
    ],
  },
  {
    heading: "8. How long we keep your information",
    body: [
      "Inquiry messages are kept for as long as needed to respond and, where relevant, to follow up on a live property discussion — typically up to 24 months. Transaction and management records are kept for the period required by Nigerian law (generally at least 6 years). You can ask us to delete inquiry data earlier at any time.",
    ],
  },
  {
    heading: "9. Your rights",
    body: [
      "You can ask us to:",
      "• Confirm what personal information we hold about you.",
      "• Correct anything that is wrong or out of date.",
      "• Delete inquiry data we no longer need to hold.",
      "• Stop contacting you.",
      "To exercise any of these rights, email info@apexskynigeria.com and we will respond within a reasonable time, usually within 14 days.",
    ],
  },
  {
    heading: "10. Contact us about privacy",
    body: [
      "For any question about this policy or how we handle your data, contact us at admin@apexskynigeria.com or via WhatsApp through the number on our contact page. We are happy to talk it through.",
    ],
  },
  {
    heading: "11. Changes to this policy",
    body: [
      "We may update this policy from time to time to reflect changes in our services, technology providers, or Nigerian law. When we make a material change, we'll update the date below and, where appropriate, notify clients we're actively working with.",
    ],
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-page max-w-3xl">
          <p className="text-sm text-muted-foreground">
            Last updated: 6 July 2026
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            This is Apexsky Nigeria's privacy policy, written in plain English.
            It explains what information we collect when you use this website
            or contact us, what we do with it, and the choices you have. If
            anything here isn't clear, get in touch — we'd rather answer a
            question than leave you guessing.
          </p>

          <div className="mt-14 space-y-12">
            {SECTIONS.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-xl font-semibold md:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                  {section.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
