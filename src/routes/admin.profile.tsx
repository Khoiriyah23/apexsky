import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCompanyProfile, useUpdateCompanyProfile } from "@/hooks/useCompanyProfile";
import { uploadImage } from "@/lib/upload-image";
import { YouTubeEmbed } from "@/components/shared/YouTubeEmbed";

export const Route = createFileRoute("/admin/profile")({
  head: () => ({
    meta: [
      { title: "Company Profile — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ProfileAdmin,
});

function ProfileAdmin() {
  const { data: profile, isLoading } = useCompanyProfile();
  const updateProfile = useUpdateCompanyProfile();

  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [saving, setSaving] = useState(false);

  // Populate form once the real row loads (or stays blank if none exists yet)
  useEffect(() => {
    if (!profile) return;
    setName(profile.name ?? "");
    setLogo(profile.logo_url ?? "");
    setPhone(profile.phone ?? "");
    setWhatsapp(profile.whatsapp_number ?? "");
    setEmail(profile.email ?? "");
    setBio(profile.bio ?? "");
    setPhoto(profile.photo_url ?? "");
    setVideoUrl(profile.video_url ?? "");
  }, [profile]);

  function readPreview(f: File | undefined, setPreview: (s: string) => void) {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setPreview(String(r.result));
    r.readAsDataURL(f);
  }

  function normalizeWhatsAppNumber(raw: string): string {
    const digits = raw.replace(/\D/g, ""); // strip everything but digits
    if (digits.startsWith("234")) return digits;
    if (digits.startsWith("0")) return "234" + digits.slice(1);
    return digits;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let logoUrl = logo;
      let photoUrl = photo;

      if (logoFile) {
        logoUrl = await uploadImage(logoFile, "company");
      }
      if (photoFile) {
        photoUrl = await uploadImage(photoFile, "company");
      }

      const normalizedWhatsapp = normalizeWhatsAppNumber(whatsapp);

      await updateProfile.mutateAsync({
        name,
        logo_url: logoUrl || null,
        phone,
        whatsapp_number: normalizedWhatsapp,
        email,
        bio,
        photo_url: photoUrl || null,
        video_url: videoUrl.trim() || null,
      });

      setWhatsapp(normalizedWhatsapp);
      toast.success("Company profile updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  }

  if (isLoading) {
    return (
      <AdminLayout title="Company Profile" description="Loading…">
        <div className="grid h-40 place-items-center text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Company Profile"
      description="Powers the Meet Apexsky block and contact details across the site."
    >
      <form
        onSubmit={submit}
        className="max-w-3xl space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Company name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>WhatsApp number (digits only)</Label>
            <Input
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="2349161234567"
            />
            <p className="text-xs text-muted-foreground">
              Country code first, no leading 0, no spaces or symbols — e.g. 2349161234567. We'll
              auto-correct common formatting mistakes when you save.
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Bio</Label>
          <textarea
            rows={5}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <UploadField
            label="Logo"
            preview={logo}
            onFile={(f) => {
              setLogoFile(f ?? null);
              readPreview(f, setLogo);
            }}
          />
          <UploadField
            label="Profile photo"
            preview={photo}
            onFile={(f) => {
              setPhotoFile(f ?? null);
              readPreview(f, setPhoto);
            }}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Company Video (YouTube URL)</Label>
          <Input
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
          />
          <p className="text-xs text-muted-foreground">
            Paste any YouTube link (Unlisted is fine). Shown on the homepage. Leave blank to hide
            that section entirely.
          </p>
          {videoUrl && (
            <div className="mt-2 max-w-md">
              <YouTubeEmbed url={videoUrl} title="Company video preview" />
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving}>
            {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
            Save profile
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
}

function UploadField({
  label,
  preview,
  onFile,
}: {
  label: string;
  preview: string;
  onFile: (f: File | undefined) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/30 px-4 py-3 text-sm hover:bg-muted/50">
        {preview ? (
          <img src={preview} alt="" className="size-14 rounded object-cover" />
        ) : (
          <Upload className="size-5 text-muted-foreground" />
        )}
        <span className="text-muted-foreground">
          {preview ? `Replace ${label.toLowerCase()}` : `Upload ${label.toLowerCase()}`}
        </span>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
      </label>
      <p className="text-xs text-muted-foreground">Max 2MB.</p>
    </div>
  );
}
