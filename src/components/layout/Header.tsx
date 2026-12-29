import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

type NavLink = { to: string; label: string };
type NavGroup = { label: string; children: NavLink[] };
type NavEntry = NavLink | NavGroup;

function isGroup(item: NavEntry): item is NavGroup {
  return "children" in item;
}

const NAV: NavEntry[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/properties", label: "Properties" },
  { to: "/engineering", label: "Engineering" },
  { to: "/logistics", label: "Logistics" },
  {
    label: "Equipment",
    children: [
      { to: "/equipment-rental", label: "Equipment Rental" },
      { to: "/equipment-sales", label: "Equipment Sales" },
    ],
  },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileEquipmentOpen, setMobileEquipmentOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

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
          {NAV.map((item) => {
            if (isGroup(item)) {
              const groupActive = item.children.some((c) => pathname.startsWith(c.to));
              return (
                <div key={item.label} className="group relative">
                  <button
                    type="button"
                    className={cn(
                      "flex items-center gap-1 text-sm transition-colors hover:text-foreground",
                      groupActive ? "font-medium text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="min-w-[200px] rounded-xl border border-border bg-background p-1.5 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                          activeProps={{ className: "text-foreground font-medium bg-muted" }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground font-medium" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            );
          })}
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
            {NAV.map((item) => {
              if (isGroup(item)) {
                const groupActive = item.children.some((c) => pathname.startsWith(c.to));
                return (
                  <div key={item.label}>
                    <button
                      type="button"
                      onClick={() => setMobileEquipmentOpen((v) => !v)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base hover:bg-muted hover:text-foreground",
                        groupActive
                          ? "bg-muted font-medium text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform",
                          mobileEquipmentOpen && "rotate-180",
                        )}
                      />
                    </button>
                    <div
                      className={cn(
                        "grid overflow-hidden transition-[grid-template-rows] duration-200",
                        mobileEquipmentOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="min-h-0">
                        <div className="flex flex-col gap-1 py-1 pl-4">
                          {item.children.map((child) => (
                            <Link
                              key={child.to}
                              to={child.to}
                              className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                              activeProps={{ className: "text-foreground font-medium bg-muted" }}
                              onClick={() => setOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              return (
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
              );
            })}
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
