import { ContactForm } from "@/components/contact/ContactForm";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { useCreateInquiry } from "@/hooks/useInquiries";

export function ContactCTA({ defaultService }: { defaultService?: string }) {
  const { data: profile } = useCompanyProfile();
  const createInquiry = useCreateInquiry();
  return (
    <section className="surface-ink py-20 md:py-28">
      <div className="container-page grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="max-w-md">
          <h2 className="font-display text-3xl leading-[1.05] font-semibold md:text-5xl">
            Still not sure where to start? Reach us and we'll take it from there.
          </h2>
          <p className="mt-5 text-base text-ink-foreground/70">
            Share a few details about what you need — real estate, engineering, logistics,
            equipment, or anything else — and our team will follow up within 24 hours.
          </p>
        </div>
        <div>
          <ContactForm
            whatsappNumber={profile?.whatsapp_number ?? undefined}
            defaultService={defaultService}
            onSubmit={async (values) => {
              await createInquiry.mutateAsync({
                property_id: null,
                name: values.name,
                phone: values.phone,
                email: values.email,
                message: values.message,
                service_requested: values.service,
                source: "contact_form",
              });
            }}
          />
        </div>
      </div>
    </section>
  );
}
