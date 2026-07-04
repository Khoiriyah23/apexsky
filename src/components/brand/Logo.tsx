import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "light" }) {
  return (
    <Link
      to="/"
      className={cn(
        "font-display text-xl font-black tracking-[-0.06em] uppercase leading-none",
        tone === "light" ? "text-ink-foreground" : "text-foreground",
        className,
      )}
    >
      Apex<span className="text-brand">sky</span>
    </Link>
  );
}
