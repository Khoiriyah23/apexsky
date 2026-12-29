import { ArrowUpRight, Loader2, Upload } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useCreateInquiry } from "@/hooks/useInquiries";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { whatsappUrl } from "@/lib/whatsapp";
import { uploadImage } from "@/lib/upload-image";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(40),
  origin: z.string().trim().min(2, "Enter the shipment origin").max(200),
  destination: z.string().trim().min(2, "Enter the shipment destination").max(200),
  cargo_weight: z.string().trim().min(1, "Enter the cargo weight").max(100),
  cargo_dimensions: z.string().trim().max(100).optional(),
  timeline: z.string().trim().min(1, "Enter your preferred shipment date").max(200),
  project_scope: z.string().trim().max(2000).optional(),
});

export function LogisticsQuoteForm({ serviceTitle }: { serviceTitle: string }) {
  const [pending, setPending] = useState(false);
  const [file, setFile] = useState<File | null>(null);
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
      let fileUrl: string | null = null;
      if (file) {
        fileUrl = await uploadImage(file, "logistics-documents");
      }

      await createInquiry.mutateAsync({
        property_id: null,
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        message: parsed.data.project_scope || null,
        source: "logistics_quote",
        service_requested: serviceTitle,
        origin: parsed.data.origin,
        destination: parsed.data.destination,
        cargo_weight: parsed.data.cargo_weight,
        cargo_dimensions: parsed.data.cargo_dimensions || null,
        timeline: parsed.data.timeline,
        project_scope: parsed.data.project_scope || null,
        file_url: fileUrl,
      });

      const waMessage = `Hello Apexsky, I'm ${parsed.data.name}. I'd like to request a logistics quote for "${serviceTitle}".\n\nOrigin: ${parsed.data.origin}\nDestination: ${parsed.data.destination}\nCargo Weight: ${parsed.data.cargo_weight}${parsed.data.cargo_dimensions ? `\nDimensions: ${parsed.data.cargo_dimensions}` : ""}\nPreferred Date: ${parsed.data.timeline}${parsed.data.project_scope ? `\nNotes: ${parsed.data.project_scope}` : ""}\n\nReach me: ${parsed.data.phone} / ${parsed.data.email}`;
      window.open(whatsappUrl(waMessage, profile?.whatsapp_number ?? undefined), "_blank");
      toast.success("Quote request sent — we'll follow up shortly.");
      form.reset();
      setFile(null);
    } catch (err: any) {
      console.error("Logistics quote request failed:", err);
      toast.error(err?.message || "Something went wrong. Please try WhatsApp instead.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-7"
    >
      <h3 className="font-display text-xl font-semibold">Request a Quote</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Tell us about your shipment — origin, destination, cargo details, and timing — and we'll
        follow up with a quotation.
      </p>

      <div className="mt-6 grid gap-4">
        <Field label="Name" name="name" placeholder="Your full name" />
        <Field label="Email Address" name="email" type="email" placeholder="you@email.com" />
        <Field label="Mobile Number" name="phone" type="tel" placeholder="+234 800 000 0000" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Origin" name="origin" placeholder="e.g. Lagos Port, Nigeria" />
          <Field label="Destination" name="destination" placeholder="e.g. Kano, Nigeria" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Cargo Weight" name="cargo_weight" placeholder="e.g. 2,500 kg" />
          <Field
            label="Cargo Dimensions (optional)"
            name="cargo_dimensions"
            placeholder="e.g. 2 x 1.2 x 1.5 m"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="timeline" className="text-xs font-medium text-muted-foreground">
            Preferred Shipment Date
          </label>
          <input
            id="timeline"
            name="timeline"
            placeholder="e.g. Within 2 weeks, flexible"
            className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="project_scope" className="text-xs font-medium text-muted-foreground">
            Additional Notes (optional)
          </label>
          <textarea
            id="project_scope"
            name="project_scope"
            rows={4}
            maxLength={2000}
            placeholder="Nature of cargo, special handling requirements, or anything else we should know…"
            className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-muted-foreground">
            Shipping Document (optional)
          </label>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/30 px-4 py-3 text-sm hover:bg-muted/50">
            <Upload className="size-5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {file ? file.name : "Upload a PDF, Word doc, or image"}
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,image/*"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-2.5 text-sm font-medium transition hover:bg-foreground hover:text-background disabled:opacity-60"
        >
          {pending ? <Loader2 className="size-4 animate-spin" /> : "Request Quote"}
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
