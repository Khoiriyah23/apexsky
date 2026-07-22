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
  project_location: z.string().trim().min(2, "Enter the project location").max(200),
  project_scope: z.string().trim().min(10, "Please describe the scope").max(2000),
  timeline: z.string().trim().min(1, "Enter your expected timeline").max(200),
});

export function EngineeringConsultationForm({ serviceTitle }: { serviceTitle: string }) {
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
        fileUrl = await uploadImage(file, "engineering-briefs");
      }

      await createInquiry.mutateAsync({
        property_id: null,
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        message: parsed.data.project_scope,
        source: "engineering_consultation",
        service_requested: serviceTitle,
        project_location: parsed.data.project_location,
        project_scope: parsed.data.project_scope,
        timeline: parsed.data.timeline,
        file_url: fileUrl,
      });

      const waMessage = `Hello Apexsky, I'm ${parsed.data.name}. I'd like to request a consultation for "${serviceTitle}".\n\nLocation: ${parsed.data.project_location}\nTimeline: ${parsed.data.timeline}\nScope: ${parsed.data.project_scope}\n\nReach me: ${parsed.data.phone} / ${parsed.data.email}`;
      window.open(whatsappUrl(waMessage, profile?.whatsapp_number ?? undefined), "_blank");
      toast.success("Consultation request sent — we'll follow up shortly.");
      form.reset();
      setFile(null);
    } catch (err: any) {
      console.error("Consultation request failed:", err);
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
      <h3 className="font-display text-xl font-semibold">Request a Consultation</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Tell us about your project — location, scope, and timeline — and we'll follow up with
        next steps.
      </p>

      <div className="mt-6 grid gap-4">
        <Field label="Name" name="name" placeholder="Your full name" />
        <Field label="Email Address" name="email" type="email" placeholder="you@email.com" />
        <Field label="Mobile Number" name="phone" type="tel" placeholder="+234 800 000 0000" />
        <Field label="Project Location" name="project_location" placeholder="e.g. Lekki, Lagos" />
        <div className="grid gap-2">
          <label htmlFor="timeline" className="text-xs font-medium text-muted-foreground">
            Expected Timeline
          </label>
          <input
            id="timeline"
            name="timeline"
            placeholder="e.g. Start within 4 weeks"
            className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="project_scope" className="text-xs font-medium text-muted-foreground">
            Project Scope
          </label>
          <textarea
            id="project_scope"
            name="project_scope"
            rows={4}
            maxLength={2000}
            placeholder="Tell us what you need help with…"
            className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-muted-foreground">
            Project Brief (optional)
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
          {pending ? <Loader2 className="size-4 animate-spin" /> : "Request Consultation"}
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
