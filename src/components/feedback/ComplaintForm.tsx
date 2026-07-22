import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useCreateInquiry } from "@/hooks/useInquiries";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { whatsappUrl } from "@/lib/whatsapp";

const CATEGORIES = [
  "General feedback",
  "Compliment",
  "Suggestion",
  "Service complaint",
  "Property/listing issue",
  "Staff conduct",
  "Other",
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(40),
  category: z.string().min(1, "Select a category"),
  message: z.string().trim().min(10, "Please share a few more details").max(2000),
});

export function ComplaintForm() {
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
        property_id: null,
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        message: parsed.data.message,
        source: "complaint",
        complaint_category: parsed.data.category,
      });

      const waMessage = `Hello Apexsky, I'm ${parsed.data.name}. I'd like to submit feedback (${parsed.data.category}).\n\n${parsed.data.message}\n\nReach me: ${parsed.data.phone} / ${parsed.data.email}`;
      window.open(whatsappUrl(waMessage, profile?.whatsapp_number ?? undefined), "_blank");
      toast.success("Thank you — your message has been sent to our team.");
      form.reset();
    } catch (err: any) {
      console.error("Feedback submission failed:", err);
      toast.error(err?.message || "Something went wrong. Please try WhatsApp instead.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
    >
      <div className="grid gap-5">
        <Field label="Name" name="name" placeholder="Your full name" />
        <Field label="Email Address" name="email" type="email" placeholder="you@email.com" />
        <Field label="Mobile Number" name="phone" type="tel" placeholder="+234 800 000 0000" />
        <div className="grid gap-2">
          <label htmlFor="category" className="text-xs font-medium text-muted-foreground">
            Category
          </label>
          <select
            id="category"
            name="category"
            defaultValue=""
            className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
            Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={2000}
            placeholder="Tell us what happened, or share your suggestion…"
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
          {pending ? "Sending…" : "Submit"}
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
