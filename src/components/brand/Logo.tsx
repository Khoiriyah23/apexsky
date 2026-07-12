import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import apexskyLogo from "@/assets/apexsky-logo.svg";

export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "light" }) {
  return (
    <Link to="/" className={cn("flex items-center", className)}>
      <img
        src={apexskyLogo}
        alt="Apexsky"
        className={cn(
          "h-8 w-auto md:h-9",
          tone === "light" && "brightness-0 invert",
        )}
      />
    </Link>
  );
}