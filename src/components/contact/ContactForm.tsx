import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { whatsappUrl } from "@/lib/whatsapp";

const SERVICE_OPTIONS = [
  "General Inquiry",
  "Real Estate",
  "Engineering & Project Services",
  "Logistics & Freight",
  "Equipment Rental",
  "Equipment Sales",
  "General Merchandise",
] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  service: z.string().trim().min(1).max(80),
  message: z.string().trim().min(10, "Tell us a little more").max(1000),
});

export type ContactFormValues = z.infer<typeof schema>;

export interface ContactFormProps {
  // Presentation-only. Backend hookup (Supabase insert) plugs in via this prop
  // so the component stays framework-agnostic when we move to plain Vite.
  onSubmit?: (values: ContactFormValues) => Promise<void> | void;
  whatsappNumber?: string;
  defaultService?: string;
}

export function ContactForm({ onSubmit, whatsappNumber, defaultService }: ContactFormProps) {
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schema.safeParse(data);

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }

    try {
      setPending(true);
      await onSubmit?.(parsed.data);
      const serviceLine =
        parsed.data.service && parsed.data.service !== "General Inquiry"
          ? `Regarding: ${parsed.data.service}\n\n`
          : "";
      // Also open WhatsApp with the composed message
      window.open(
        whatsappUrl(
          `Hello Apexsky, my name is ${parsed.data.name}.\n\n${serviceLine}${parsed.data.message}\n\nReach me at ${parsed.data.phone} / ${parsed.data.email}.`,
          whatsappNumber,
        ),
        "_blank",
      );
      toast.success("Message ready — we'll respond shortly.");
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try WhatsApp instead.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-card p-6 text-card-foreground shadow-2xl md:p-8"
    >
      <div className="grid gap-5">
        <Field label="Name" name="name" placeholder="e.g. Adaeze Okafor" />
        <Field label="Email Address" name="email" type="email" placeholder="you@email.com" />
        <Field label="Mobile Number" name="phone" type="tel" placeholder="+234 800 000 0000" />
        <div className="grid gap-2">
          <label htmlFor="service" className="text-xs font-medium text-muted-foreground">
            What are you interested in?
          </label>
          <select
            id="service"
            name="service"
            defaultValue={defaultService ?? "General Inquiry"}
            className="h-11 rounded-xl border border-input bg-background px-4 text-sm outline-none transition focus:border-foreground"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us what you're looking for…"
            maxLength={1000}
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
          {pending ? "Sending…" : "Send"}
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
