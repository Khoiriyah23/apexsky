import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { useCreateInquiry } from "@/hooks/useInquiries";
import { inquireUrl } from "@/lib/whatsapp";

export function useQuickWhatsAppInquire() {
  const { data: profile } = useCompanyProfile();
  const createInquiry = useCreateInquiry();

  return async function quickInquire(property: { id: string; title: string; reference_number: string }) {
    try {
      await createInquiry.mutateAsync({
        property_id: property.id,
        name: "Website visitor",
        phone: null,
        email: null,
        message: `Quick WhatsApp inquiry from property card: "${property.title}" (${property.reference_number}).`,
        source: "whatsapp",
      });
    } catch {
      // Non-blocking — still open WhatsApp even if the DB write fails
    }
    window.open(
      inquireUrl(property.title, property.reference_number, profile?.whatsapp_number ?? undefined),
      "_blank",
    );
  };
}