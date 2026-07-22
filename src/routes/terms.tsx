import { createFileRoute } from "@tanstack/react-router";
import heroAbout from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Apexsky Nigeria" },
      {
        name: "description",
        content:
          "The terms governing your use of the Apexsky Nigeria website and our real estate services.",
      },
      { property: "og:title", content: "Terms & Conditions — Apexsky Nigeria" },
    ],
  }),
  component: TermsPage,
});

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "1. Acceptance of these terms",
    body: [
      "By accessing or using this website, you agree to these Terms & Conditions. If you do not agree, please do not use this site. We may update these terms from time to time, as explained in Section 12.",
    ],
  },
  {
    heading: "2. About Apexsky Nigeria",
    body: [
      "Apexsky Nigeria (\"Apexsky\", \"we\", \"our\", \"us\") is a real estate agency and property management company operating across Nigeria, serving local clients and the Nigerian diaspora. This website is provided as a source of property listings, information, and a way to reach our team.",
    ],
  },
  {
    heading: "3. Using this website",
    body: [
      "You may browse listings, read our blog, and submit inquiry, inspection, or feedback forms for personal, non-commercial use. You agree not to: scrape or systematically extract data from this site; impersonate Apexsky or any other person; submit false, misleading, or fraudulent information through any form; or attempt to interfere with the site's normal operation or security.",
    ],
  },
  {
    heading: "4. Property listings and accuracy",
    body: [
      "We make reasonable efforts to keep property listings accurate and up to date, but prices, availability, specifications, and status can change without notice — a listing shown as \"Available\" may already be under offer by the time you inquire. Listing details do not constitute a legal offer, valuation, or financial advice. Always verify current details with our team, and seek independent legal or financial advice before making any purchase, rental, or investment decision.",
    ],
  },
  {
    heading: "5. Inquiries, inspections, and WhatsApp communication",
    body: [
      "Submitting an inquiry, inspection request, or feedback form does not create any binding obligation between you and Apexsky. Inspection dates and times you request are subject to our confirmation and may be rescheduled. Once you contact us via WhatsApp, that conversation is also subject to WhatsApp's own terms of service, which we do not control.",
    ],
  },
  {
    heading: "6. Fees, offers, and transactions",
    body: [
      "Any applicable agency, legal, or statutory fees will be disclosed to you directly by our team before you commit to a transaction — they are not necessarily reflected in the listing price shown on this site. No purchase, rental, or management agreement is formed through this website; formal engagement only takes effect once a separate written agreement is signed by both parties.",
    ],
  },
  {
    heading: "7. Intellectual property",
    body: [
      "The Apexsky name, logo, photography, and written content on this site belong to Apexsky Nigeria or are used under licence, unless otherwise stated. You may not reproduce, redistribute, or use our branding or content for commercial purposes without our written permission.",
    ],
  },
  {
    heading: "8. Third-party links and services",
    body: [
      "This site links to third-party services, including WhatsApp and our social media accounts. We are not responsible for the content, availability, or privacy practices of those third-party services once you leave our site.",
    ],
  },
  {
    heading: "9. Limitation of liability",
    body: [
      "This website and its content are provided \"as is,\" without warranty of completeness or accuracy. To the fullest extent permitted by Nigerian law, Apexsky is not liable for any indirect, incidental, or consequential loss arising from your use of this site or reliance on listing information. Nothing in these terms limits our liability where such limitation is not permitted by law.",
    ],
  },
  {
    heading: "10. Protecting yourself from fraud",
    body: [
      "Apexsky only accepts payment through verified company channels, and we will never ask you to pay into a personal account. If you receive a suspicious message claiming to be from Apexsky, do not send payment — verify directly with our official contact details before proceeding. See our fraud notice on property pages for more.",
    ],
  },
  {
    heading: "11. Governing law",
    body: [
      "These terms are governed by the laws of the Federal Republic of Nigeria. Any dispute arising from your use of this website will be subject to the exclusive jurisdiction of the Nigerian courts.",
    ],
  },
  {
    heading: "12. Changes to these terms",
    body: [
      "We may update these Terms & Conditions from time to time to reflect changes in our services or in Nigerian law. When we make a material change, we'll update the date below.",
    ],
  },
  {
    heading: "13. Contact us",
    body: [
      "Questions about these terms? Email us at admin@apexskynigeria.com or reach us via WhatsApp through the number on our contact page.",
    ],
  },
];

function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        image={heroAbout}
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Terms & Conditions" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-page max-w-3xl">
          <p className="text-sm text-muted-foreground">Last updated: 16 July 2026</p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            These are the terms and conditions for using the Apexsky Nigeria website. Please read
            them alongside our Privacy Policy and Cookie Policy. If anything here isn't clear, get
            in touch — we'd rather answer a question than leave you guessing.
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
