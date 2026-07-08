import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateCompanyProfile, useAdminProfile } from "@/lib/admin-store";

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
  const profile = useAdminProfile();
  const [name, setName] = useState(profile.name);
  const [logo, setLogo] = useState(profile.logo_url ?? "");
  const [phone, setPhone] = useState(profile.phone);
  const [whatsapp, setWhatsapp] = useState(profile.whatsapp_number);
  const [email, setEmail] = useState(profile.email);
  const [bio, setBio] = useState(profile.bio);
  const [photo, setPhoto] = useState(profile.photo_url ?? "");

  function readFile(f: File | undefined, setter: (s: string) => void) {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setter(String(r.result));
    r.readAsDataURL(f);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    updateCompanyProfile({
      name,
      logo_url: logo || null,
      phone,
      whatsapp_number: whatsapp,
      email,
      bio,
      photo_url: photo || null,
    });
    toast.success("Company profile updated.");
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
            <Input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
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
          <UploadField label="Logo" preview={logo} onFile={(f) => readFile(f, setLogo)} />
          <UploadField
            label="Profile photo"
            preview={photo}
            onFile={(f) => readFile(f, setPhoto)}
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit">Save profile</Button>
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
    </div>
  );
}
