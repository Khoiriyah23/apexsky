import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import footerBg from "@/assets/hero-about.jpg";
import { whatsappUrl } from "@/lib/whatsapp";
import lettermarkLogo from "@/assets/apexsky-lettermark.svg";

const FOOTER_NAV = [
  { to: "/about", label: "About Us" },
  { to: "/properties", label: "Properties" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact Us" },
] as const;

// Minimal TikTok glyph (lucide has no TikTok icon)
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.6 6.3a5.6 5.6 0 0 1-3.3-1.1 5.6 5.6 0 0 1-2.2-4H10v13.4a2.9 2.9 0 1 1-2-2.8V7.6A6.5 6.5 0 1 0 14 14V9.5a9.3 9.3 0 0 0 5.6 1.9V6.3Z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.5 3.5A11.9 11.9 0 0 0 2.1 17.7L.5 23.5l6-1.6A11.9 11.9 0 1 0 20.5 3.5Zm-8.6 18.1a9.7 9.7 0 0 1-4.9-1.3l-.4-.2-3.6 1 1-3.5-.2-.4a9.7 9.7 0 1 1 8.1 4.4Zm5.5-7.3c-.3-.2-1.8-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8 8 0 0 1-2.3-1.5 8.9 8.9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5a.6.6 0 0 0 0-.5c0-.2-.7-1.7-.9-2.3s-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4A3.5 3.5 0 0 0 5.5 9c0 1.7 1.2 3.3 1.4 3.5s2.4 3.6 5.7 5c2 .8 2.7.9 3.7.7a3.1 3.1 0 0 0 2-1.5 2.5 2.5 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.4Z" />
    </svg>
  );
}

const SOCIALS = [
  { href: "https://instagram.com", label: "Instagram", Icon: Instagram },
  { href: "https://tiktok.com", label: "TikTok", Icon: TikTokIcon },
  { href: whatsappUrl("Hello Apexsky, I'd like to enquire."), label: "WhatsApp", Icon: WhatsAppIcon },
];

export function Footer() {
  return (
    <footer className="surface-ink relative isolate overflow-hidden pt-24">
      {/* Giant brand wordmark */}
      <div
        className="relative h-[46vw] max-h-[560px] min-h-[280px] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${footerBg})` }}
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-[4vw]">
  <img
    src={lettermarkLogo}
    alt="Apexsky"
    className="h-auto w-full opacity-95 brightness-0 invert select-none"
  />
</div>
      </div>

      <div className="container-page relative z-10 -mt-2 pb-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-card px-6 py-8 text-card-foreground shadow-xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <nav className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {FOOTER_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Apexsky Nigeria. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/feedback" className="hover:text-foreground">
                Feedback &amp; Complaints
              </Link>
              <Link to="/terms" className="hover:text-foreground">
                Terms &amp; Conditions
              </Link>
              <Link to="/cookies" className="hover:text-foreground">
                Cookie Policy
              </Link>
              <Link to="/privacy" className="hover:text-foreground">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
