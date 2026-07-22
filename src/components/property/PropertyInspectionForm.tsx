import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useCreateInquiry } from "@/hooks/useInquiries";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { whatsappUrl } from "@/lib/whatsapp";

const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(40),
  preferred_date: z.string().min(1, "Select a preferred date"),
  preferred_time: z.string().min(1, "Select a preferred time"),
  attendees: z.string().min(1, "Enter number of attendees"),
  message: z.string().trim().max(2000).optional(),
});

export function PropertyInspectionForm({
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
        message: parsed.data.message || null,
        source: "inspection",
        preferred_date: parsed.data.preferred_date,
        preferred_time: parsed.data.preferred_time,
        attendees: Number(parsed.data.attendees),
      });

      const waMessage = `Hello Apexsky, I'm ${parsed.data.name}. I'd like to book an inspection for "${propertyTitle}" (ref: ${referenceNumber}).\n\nPreferred date: ${parsed.data.preferred_date}\nPreferred time: ${parsed.data.preferred_time}\nAttendees: ${parsed.data.attendees}\n\nReach me: ${parsed.data.phone} / ${parsed.data.email}`;
      window.open(whatsappUrl(waMessage, profile?.whatsapp_number ?? undefined), "_blank");
      toast.success("Inspection request sent — we'll confirm shortly.");
      form.reset();
    } catch (err: any) {
      console.error("Inspection booking failed:", err);
      toast.error(err?.message || "Something went wrong. Please try WhatsApp instead.");
    } finally {
      setPending(false);
    }
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-7"
    >
      <h3 className="font-display text-xl font-semibold">Book an Inspection</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Schedule a walkthrough at a time that works for you. We'll confirm by WhatsApp or phone.
      </p>

      <div className="mt-6 grid gap-4">
        <Field label="Name" name="name" placeholder="Your full name" />
        <Field label="Email Address" name="email" type="email" placeholder="you@email.com" />
        <Field label="Mobile Number" name="phone" type="tel" placeholder="+234 800 000 0000" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label htmlFor="preferred_date" className="text-xs font-medium text-muted-foreground">
              Preferred date
            </label>
            <input
              id="preferred_date"
              name="preferred_date"
              type="date"
              min={today}
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="preferred_time" className="text-xs font-medium text-muted-foreground">
              Preferred time
            </label>
            <select
              id="preferred_time"
              name="preferred_time"
              defaultValue=""
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
            >
              <option value="" disabled>
                Select a time
              </option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-2">
          <label htmlFor="attendees" className="text-xs font-medium text-muted-foreground">
            Number of attendees
          </label>
          <input
            id="attendees"
            name="attendees"
            type="number"
            min={1}
            max={20}
            defaultValue={1}
            className="w-32 rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="insp-message" className="text-xs font-medium text-muted-foreground">
            Notes (optional)
          </label>
          <textarea
            id="insp-message"
            name="message"
            rows={3}
            maxLength={2000}
            placeholder="Anything specific you'd like to see or ask about…"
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
          {pending ? "Sending…" : "Request Inspection"}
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
