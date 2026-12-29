import { ArrowUpRight, Search } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import heroImg from "@/assets/hero-home.jpg";
import { whatsappUrl } from "@/lib/whatsapp";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 80]);
  const { data: profile } = useCompanyProfile();

  return (
    <section className="surface-ink relative isolate overflow-hidden">
      <motion.img
        src={heroImg}
        alt="Apexsky Nigeria — integrated business solutions"
        width={1920}
        height={1280}
        style={reduce ? undefined : { y, scale: 1.08 }}
        className="absolute inset-0 -z-10 size-full object-cover opacity-55"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/50 via-ink/30 to-ink" />

      <div className="container-page pt-20 pb-16 md:pt-28 md:pb-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-medium text-ink-foreground/70 uppercase tracking-[0.3em]">
            Nigeria · Statewide
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.02] font-semibold text-ink-foreground md:text-6xl lg:text-7xl">
            One Partner, <em className="font-light italic text-brand">Infinite Solutions</em>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-ink-foreground/70 md:text-lg">
            Apexsky is your integrated partner for Real Estate, Engineering, Logistics, and
            Equipment across Nigeria — handled through a single, senior point of contact from
            first enquiry to delivery.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#divisions"
              className="tap inline-flex items-center gap-2 rounded-full bg-ink-foreground px-6 py-3 text-sm font-medium text-ink hover:opacity-90"
            >
              Explore Our Divisions
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href={whatsappUrl(
                "Hello Apexsky, I'd like to find out more about your services.",
                profile?.whatsapp_number ?? undefined,
              )}
              target="_blank"
              rel="noreferrer"
              className="tap inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-6 py-3 text-sm font-medium text-ink-foreground hover:bg-ink-foreground/10"
            >
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 md:mt-16"
        >
          <p className="text-center text-sm font-medium text-ink-foreground/70">
            Looking to buy, rent, or invest in property?
          </p>
          <SearchBar />
        </motion.div>
      </div>
    </section>
  );
}

function SearchBar() {
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const category = String(form.get("category") ?? "");
    const listingType = String(form.get("listingType") ?? "");
    const location = String(form.get("location") ?? "").trim();
    const price = String(form.get("price") ?? "");

    navigate({
      to: "/properties",
      search: {
        ...(category ? { category } : {}),
        ...(listingType ? { listingType } : {}),
        ...(location ? { q: location } : {}),
        ...(price && price !== "all" ? { price } : {}),
      },
    });
  }

  return (
    <form
      className="mx-auto mt-4 grid max-w-5xl gap-2 rounded-2xl bg-card p-2 text-card-foreground shadow-2xl md:grid-cols-[1.1fr_1fr_1.2fr_1.2fr_auto] md:gap-0 md:rounded-full md:p-2"
      onSubmit={handleSubmit}
    >
      <SelectField label="Category" name="category">
        <option value="">Any category</option>
        <option value="residential">Residential</option>
        <option value="commercial">Commercial</option>
        <option value="land">Land</option>
      </SelectField>
      <SelectField label="Listing" name="listingType">
        <option value="">Any</option>
        <option value="sale">For sale</option>
        <option value="rent">For rent</option>
      </SelectField>
      <InputField label="Location" name="location" placeholder="e.g. Lekki, Lagos" />
      <SelectField label="Price range" name="price">
        <option value="all">Any budget</option>
        <option value="under100">Under ₦100M</option>
        <option value="100to250">₦100M – ₦250M</option>
        <option value="250to500">₦250M – ₦500M</option>
        <option value="over500">Over ₦500M</option>
      </SelectField>
      <button
        type="submit"
        className="tap mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:opacity-90 md:mt-0"
      >
        <Search className="size-4" /> Search
        <ArrowUpRight className="size-4" />
      </button>
    </form>
  );
}

function InputField({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-0.5 rounded-xl px-4 py-2.5 hover:bg-muted md:rounded-full">
      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <input
        name={name}
        placeholder={placeholder}
        className="bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  children,
}: {
  label: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-0.5 rounded-xl px-4 py-2.5 hover:bg-muted md:rounded-full">
      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <select
        name={name}
        className="cursor-pointer appearance-none bg-transparent text-sm text-foreground outline-none"
      >
        {children}
      </select>
    </label>
  );
}
