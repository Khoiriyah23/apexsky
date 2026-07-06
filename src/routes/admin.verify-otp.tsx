import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell } from "@/components/admin/AuthShell";
import { Button } from "@/components/ui/button";

const searchSchema = z.object({ email: z.string().email() });

export const Route = createFileRoute("/admin/verify-otp")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Enter OTP — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: VerifyOtp,
});

function VerifyOtp() {
  const navigate = useNavigate();
  const { email } = Route.useSearch();
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  function setDigit(i: number, val: string) {
    const v = val.replace(/\D/g, "").slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
    if (v && i < 5) inputsRef.current[i + 1]?.focus();
  }

  function onKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputsRef.current[i - 1]?.focus();
  }

  function onPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!text) return;
    e.preventDefault();
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < text.length; i++) next[i] = text[i];
    setDigits(next);
    inputsRef.current[Math.min(text.length, 5)]?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const token = digits.join("");
    if (token.length !== 6) {
      toast.error("Enter the 6-digit code");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    navigate({ to: "/admin/reset-password" });
  }

  async function resend() {
    if (countdown > 0) return;
    setResending(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: false },
    });
    setResending(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Code resent");
    setCountdown(30);
  }

  const mm = String(Math.floor(countdown / 60)).padStart(2, "0");
  const ss = String(countdown % 60).padStart(2, "0");

  return (
    <AuthShell showBack>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Enter OTP</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        We have sent an OTP code to your registered email address to reset your password.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-6">
        <div className="flex gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              onPaste={onPaste}
              className="h-14 w-14 rounded-2xl border border-input bg-background text-center font-display text-2xl font-semibold focus:border-foreground focus:outline-none"
            />
          ))}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-full bg-ink text-ink-foreground hover:bg-ink/90"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : "Submit"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Resend It?{" "}
          {countdown > 0 ? (
            <span className="font-semibold text-foreground">
              {mm}:{ss}
            </span>
          ) : (
            <button
              type="button"
              onClick={resend}
              disabled={resending}
              className="font-semibold text-foreground hover:text-brand"
            >
              {resending ? "Sending…" : "Resend"}
            </button>
          )}
        </p>
      </form>
    </AuthShell>
  );
}
