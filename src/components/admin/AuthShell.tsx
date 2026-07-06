import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";

export function AuthShell({ children, showBack }: { children: ReactNode; showBack?: boolean }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-page py-8">
        <Logo />
      </div>
      <div className="container-page flex flex-col items-center pb-16 pt-4">
        <div className="w-full max-w-md">
          {showBack && (
            <Link
              to="/admin/login"
              className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span aria-hidden>←</span> Back
            </Link>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
