import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useCreateInquiry } from "@/hooks/useInquiries";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { whatsappUrl } from "@/lib/whatsapp";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(40),
  message: z.string().trim().min(5, "Tell us a little more").max(2000),
});

export function PropertyInquiryForm({
  propertyId,
  propertyTitle,
  referenceNumber,
}: {
  propertyId: string;
  propertyTitle: string;
  referenceNumber: string;
}) {
  const [pending, setPending] = useState(false);
  const createInquiry = useCreateInquiry();
  const { data: profile } = useCompanyProfile();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setPending(true);
    try {
      await createInquiry.mutateAsync({
        property_id: propertyId,
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        message: parsed.data.message,
        source: "contact_form",
      });

      const waMessage = `Hello Apexsky, I'm ${parsed.data.name}. I'd like more info on "${propertyTitle}" (ref: ${referenceNumber}).\n\n${parsed.data.message}\n\nReach me: ${parsed.data.phone} / ${parsed.data.email}`;
      window.open(whatsappUrl(waMessage, profile?.whatsapp_number ?? undefined), "_blank");
      toast.success("Inquiry sent — we'll follow up shortly.");
      form.reset();
    } catch (err) {
      console.error("Inquiry submission failed:", err);
      toast.error(
        err instanceof Error ? `Failed: ${err.message}` : "Something went wrong. Please try WhatsApp instead.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-7"
    >
      <h3 className="font-display text-xl font-semibold">Inquiry Form</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Your details go straight to our team. We reply within one business day.
      </p>

      <div className="mt-6 grid gap-4">
        <Field label="Name" name="name" placeholder="Your full name" />
        <Field label="Email Address" name="email" type="email" placeholder="you@email.com" />
        <Field label="Mobile Number" name="phone" type="tel" placeholder="+234 800 000 0000" />
        <div className="grid gap-2">
          <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={2000}
            defaultValue={`Hi Apexsky, I'd like more information about "${propertyTitle}".`}
            className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-2.5 text-sm font-medium transition hover:bg-foreground hover:text-background disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send Inquiry"}
        </button>
        <span className="grid size-10 place-items-center rounded-full border border-foreground/70">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={name} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
      />
    </div>
  );
}
