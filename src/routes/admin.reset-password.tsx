import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell } from "@/components/admin/AuthShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset Password — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        toast.error("Session expired. Please request a new code.");
        navigate({ to: "/admin/forgot-password" });
        return;
      }
      setChecking(false);
    });
  }, [navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Password updated");
    navigate({ to: "/admin/login" });
  }

  if (checking) {
    return (
      <AuthShell>
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="animate-spin" />
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell showBack>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Reset Password</h1>
      <p className="mt-2 text-sm text-muted-foreground">Enter your new password here</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="p1">Enter New Password</Label>
          <div className="relative">
            <Input
              id="p1"
              type={show1 ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-full px-5 pr-12"
            />
            <button
              type="button"
              onClick={() => setShow1((v) => !v)}
              className="absolute inset-y-0 right-4 flex items-center text-muted-foreground hover:text-foreground"
              aria-label={show1 ? "Hide password" : "Show password"}
            >
              {show1 ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="p2">Re-Enter New Password</Label>
          <div className="relative">
            <Input
              id="p2"
              type={show2 ? "text" : "password"}
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="h-12 rounded-full px-5 pr-12"
            />
            <button
              type="button"
              onClick={() => setShow2((v) => !v)}
              className="absolute inset-y-0 right-4 flex items-center text-muted-foreground hover:text-foreground"
              aria-label={show2 ? "Hide password" : "Show password"}
            >
              {show2 ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-full bg-ink text-ink-foreground hover:bg-ink/90"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : "Reset Password"}
        </Button>
      </form>
    </AuthShell>
  );
}
