import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/properties", label: "Properties" },
  { to: "/engineering", label: "Engineering" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={
        reduce
          ? undefined
          : {
              backdropFilter: scrolled ? "blur(14px)" : "blur(8px)",
              backgroundColor: scrolled
                ? "color-mix(in oklab, var(--color-background) 88%, transparent)"
                : "color-mix(in oklab, var(--color-background) 78%, transparent)",
            }
      }
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur"
    >
      <motion.div
        initial={false}
        animate={reduce ? undefined : { height: scrolled ? 60 : 76 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="container-page flex items-center justify-between gap-6"
      >
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground font-medium" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            to="/contact"
            className="tap inline-flex items-center gap-2 rounded-full border border-foreground/80 px-5 py-2 text-sm font-medium hover:bg-foreground hover:text-background"
          >
            Contact Us
            <span className="grid size-5 place-items-center rounded-full bg-foreground text-background">
              <ArrowUpRight className="size-3" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="tap grid size-10 place-items-center rounded-full border border-border md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </motion.div>

      <div
        className={cn(
          "grid overflow-hidden border-t border-border/60 transition-[grid-template-rows] duration-300 md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <div className="container-page flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-lg px-3 py-2.5 text-base text-muted-foreground hover:bg-muted hover:text-foreground"
                activeProps={{ className: "text-foreground font-medium bg-muted" }}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="tap mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
            >
              Contact Us
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
