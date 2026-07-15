// Shared types + presentation helpers for Property/Testimonial/FAQ.
// Property/Company/Inquiry data itself is fetched live from Supabase via
// src/hooks/useProperties.ts, useCompanyProfile.ts, useInquiries.ts.
// Testimonials and FAQs remain static site content (no Supabase table for them).

export type PropertyCategory = "residential" | "commercial" | "land";
export type ListingType = "sale" | "rent";
export type PropertyStatus =
  | "under_construction"
  | "available"
  | "sold"
  | "let"
  | "reserved";
export type PricePeriod = "monthly" | "annually" | "per_sqm";
export type InquirySource = "whatsapp" | "contact_form";
export type InquiryStatus = "new" | "contacted" | "closed";

export interface PropertyImage {
  id: string;
  property_id: string;
  image_url: string;
  is_cover: boolean;
  sort_order: number;
}

export interface Amenity {
  id: string;
  name: string;
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  reference_number: string;
  description: string;
  category: PropertyCategory;
  listing_type: ListingType;
  status: PropertyStatus;
  price: number;
  price_currency: string; // e.g. "NGN"
  price_period: PricePeriod | null;
  bedrooms: number | null;
  bathrooms: number | null;
  land_size: number | null; // sqm
  building_size: number | null; // sqm
  built_up_area: string | null;
  dimensions: string | null;
  carpet_area: string | null;
  built_year: string | null;
  balcony_count: number | null;
  parking_info: string | null;
  location_state: string;
  location_city: string;
  location_area: string;
  full_address: string;
  featured: boolean;
  images: PropertyImage[];
  amenities: Amenity[];
}

export interface Inquiry {
  id: string;
  property_id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  source: InquirySource;
  status: InquiryStatus;
  created_at: string;
}

export interface CompanyProfile {
  name: string;
  logo_url: string | null;
  phone: string;
  whatsapp_number: string;
  email: string;
  bio: string;
  photo_url: string | null;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

// ---------------------------------------------------------------------------
// Presentation helpers
// ---------------------------------------------------------------------------

export function coverImage(p: Property): string {
  const cover = p.images.find((i) => i.is_cover) ?? p.images[0];
  return cover?.image_url ?? "";
}

export function galleryImages(p: Property): string[] {
  return [...p.images]
    .sort((a, b) => Number(b.is_cover) - Number(a.is_cover) || a.sort_order - b.sort_order)
    .map((i) => i.image_url);
}

export function locationLabel(p: Property): string {
  return p.full_address || `${p.location_area}, ${p.location_city}`;
}

const CURRENCY_SYMBOLS: Record<string, string> = { NGN: "₦", USD: "$", GBP: "£", EUR: "€" };
const PERIOD_LABELS: Record<PricePeriod, string> = {
  monthly: "/ mo",
  annually: "/ yr",
  per_sqm: "/ sqm",
};

export function formatPrice(p: Property): string {
  const symbol = CURRENCY_SYMBOLS[p.price_currency] ?? `${p.price_currency} `;
  const amount = new Intl.NumberFormat("en-NG").format(p.price);
  const period = p.price_period ? ` ${PERIOD_LABELS[p.price_period]}` : "";
  return `${symbol}${amount}${period}`;
}

export function displaySizeSqm(p: Property): number | null {
  return p.building_size ?? p.land_size ?? null;
}

// ---------------------------------------------------------------------------
// Testimonials & FAQs (static site content — no Supabase table)
// ---------------------------------------------------------------------------

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Apexsky handled our Lagos purchase from London end-to-end — verified title, walkthrough videos, and lawyer coordination. We closed without setting foot in Nigeria until move-in day.",
    author: "Diaspora Buyer",
    role: "Residential purchase, Lekki",
  },
  {
    id: "t2",
    quote:
      "We needed a serviced office in Abuja on a tight timeline. Their team shortlisted three options in 48 hours and negotiated the lease terms with us.",
    author: "Corporate Tenant",
    role: "Commercial lease, Abuja",
  },
  {
    id: "t3",
    quote:
      "Straightforward, no runaround. They flagged risks on two plots I was considering and steered me to a properly documented parcel.",
    author: "Land Investor",
    role: "Land acquisition, Ibeju-Lekki",
  },
];

export const FAQS: FAQ[] = [
  {
    id: "f1",
    question: "Which locations do you cover across Nigeria?",
    answer:
      "We operate statewide with active listings in Lagos, Abuja, Port Harcourt, Ibadan, and Enugu. For other states, we source on request through our verified partner network.",
  },
  {
    id: "f2",
    question: "Can I buy from abroad as a diaspora client?",
    answer:
      "Yes. We provide virtual tours, verified title checks, lawyer coordination, and remote signing so you can transact securely from anywhere in the world.",
  },
  {
    id: "f3",
    question: "Do you handle land title verification?",
    answer:
      "Every property we list is pre-screened for title authenticity — C of O, Governor's Consent, or Deed of Assignment where applicable — before it reaches you.",
  },
  {
    id: "f4",
    question: "What does your property management service include?",
    answer:
      "Tenant sourcing and vetting, rent collection, maintenance coordination, statutory compliance, and quarterly performance reports for landlords.",
  },
];