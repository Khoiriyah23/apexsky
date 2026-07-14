// Mock data layer. Field names mirror the real (external) Supabase schema
// we'll connect to later — do not rename them. Presentation-only helpers
// (formatPrice, coverImage, locationLabel) live at the bottom.

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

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
  // Related (denormalized for mock convenience)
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
// Company profile (mock)
// ---------------------------------------------------------------------------

export const COMPANY_PROFILE: CompanyProfile = {
  name: "Apexsky Nigeria",
  logo_url: null,
  phone: "+234 800 000 0000",
  whatsapp_number: "2348000000000",
  email: "hello@apexskyng.com",
  bio: "Apexsky is a Nigerian real estate agency and property management firm serving buyers, tenants, landlords, and investors statewide — with a single, senior point of contact for every engagement.",
  photo_url: null,
};

// ---------------------------------------------------------------------------
// Properties (mock)
// ---------------------------------------------------------------------------

function img(
  property_id: string,
  url: string,
  sort_order: number,
  is_cover = false,
): PropertyImage {
  return {
    id: `${property_id}-img-${sort_order}`,
    property_id,
    image_url: url,
    is_cover,
    sort_order,
  };
}

export const FEATURED_PROPERTIES: Property[] = [
  {
    id: "p1",
    title: "Contemporary 5-Bedroom Duplex",
    slug: "contemporary-5-bedroom-duplex-lekki",
    reference_number: "APX-RE-0001",
    description:
      "A statement contemporary duplex on a quiet street in Lekki Phase 1 — floor-to-ceiling glazing, private landscaped garden, and a rooftop terrace with an open view of the lagoon. Finished to a spec normally reserved for private commissions: full smart-home wiring, imported sanitary ware, and an inverter-backed solar array covering essential loads. Titled land (Governor's Consent) with legal file ready for inspection.",
    category: "residential",
    listing_type: "sale",
    status: "available",
    price: 280_000_000,
    price_currency: "NGN",
    price_period: null,
    bedrooms: 5,
    bathrooms: 6,
    land_size: null,
    building_size: 520,
    built_up_area: "520 sqm",
    dimensions: "20 × 26 m",
    carpet_area: "430 sqm",
    built_year: "2024",
    balcony_count: 3,
    parking_info: "4-car covered garage",
    location_state: "Lagos",
    location_city: "Lagos",
    location_area: "Lekki Phase 1",
    full_address: "Lekki Phase 1, Lagos",
    featured: true,
    images: [
      img("p1", property1, 0, true),
      img("p1", property2, 1),
      img("p1", property4, 2),
    ],
    amenities: [
      { id: "a-p1-1", name: "Rooftop terrace" },
      { id: "a-p1-2", name: "Private landscaped garden" },
      { id: "a-p1-3", name: "Inverter-backed solar" },
      { id: "a-p1-4", name: "Smart-home wiring" },
      { id: "a-p1-5", name: "24/7 estate security" },
      { id: "a-p1-6", name: "Fibre internet ready" },
    ],
  },
  {
    id: "p2",
    title: "Grade-A Commercial Tower",
    slug: "grade-a-commercial-tower-abuja-cbd",
    reference_number: "APX-RE-0002",
    description:
      "Grade-A office space in Abuja's Central Business District — flexible floor plates, dedicated backup power, ample tenant parking, and a fitted ground-floor lobby. Ideal for corporate HQs, embassies, or professional services firms.",
    category: "commercial",
    listing_type: "rent",
    status: "available",
    price: 4_200_000,
    price_currency: "NGN",
    price_period: "per_sqm",
    bedrooms: null,
    bathrooms: 12,
    land_size: null,
    building_size: 1800,
    built_up_area: "1,800 sqm",
    dimensions: "36 × 50 m",
    carpet_area: "1,540 sqm",
    built_year: "2022",
    balcony_count: 0,
    parking_info: "40-bay secured parking",
    location_state: "FCT",
    location_city: "Abuja",
    location_area: "Central Business District",
    full_address: "Central Business District, Abuja",
    featured: true,
    images: [
      img("p2", property2, 0, true),
      img("p2", property1, 1),
      img("p2", property3, 2),
    ],
    amenities: [
      { id: "a-p2-1", name: "Dedicated backup power" },
      { id: "a-p2-2", name: "Fitted ground-floor lobby" },
      { id: "a-p2-3", name: "40-bay secured parking" },
      { id: "a-p2-4", name: "High-speed lifts" },
      { id: "a-p2-5", name: "CCTV & 24/7 security" },
      { id: "a-p2-6", name: "Flexible floor plates" },
    ],
  },
  {
    id: "p3",
    title: "Waterfront Land Parcel",
    slug: "waterfront-land-parcel-ibeju-lekki",
    reference_number: "APX-RE-0003",
    description:
      "A rare 1,000 sqm titled parcel with direct waterfront access along the Ibeju-Lekki corridor. Positioned inside a gated, master-planned enclave with paved access roads, drainage, and perimeter security. C of O in hand, survey plan available.",
    category: "land",
    listing_type: "sale",
    status: "reserved",
    price: 95_000_000,
    price_currency: "NGN",
    price_period: null,
    bedrooms: null,
    bathrooms: null,
    land_size: 1000,
    building_size: null,
    built_up_area: null,
    dimensions: "25 × 40 m",
    carpet_area: null,
    built_year: null,
    balcony_count: null,
    parking_info: null,
    location_state: "Lagos",
    location_city: "Lagos",
    location_area: "Ibeju-Lekki",
    full_address: "Ibeju-Lekki, Lagos",
    featured: true,
    images: [img("p3", property3, 0, true), img("p3", property4, 1)],
    amenities: [
      { id: "a-p3-1", name: "C of O title" },
      { id: "a-p3-2", name: "Gated master-planned enclave" },
      { id: "a-p3-3", name: "Paved access roads" },
      { id: "a-p3-4", name: "Drainage in place" },
      { id: "a-p3-5", name: "Perimeter security" },
      { id: "a-p3-6", name: "Direct waterfront access" },
    ],
  },
  {
    id: "p4",
    title: "Signature Terrace Residence",
    slug: "signature-terrace-residence-ikoyi",
    reference_number: "APX-RE-0004",
    description:
      "A four-bedroom terrace inside a boutique Ikoyi development — private entrance, en-suite bedrooms, chef's kitchen, staff quarters, and a residents-only pool deck. Handover Q2 2026; early tenants can influence final fittings.",
    category: "residential",
    listing_type: "rent",
    status: "under_construction",
    price: 18_500_000,
    price_currency: "NGN",
    price_period: "annually",
    bedrooms: 4,
    bathrooms: 5,
    land_size: null,
    building_size: 380,
    built_up_area: "380 sqm",
    dimensions: "12 × 32 m",
    carpet_area: "310 sqm",
    built_year: "2026 (est.)",
    balcony_count: 2,
    parking_info: "2-car covered + guest bay",
    location_state: "Lagos",
    location_city: "Lagos",
    location_area: "Ikoyi",
    full_address: "Ikoyi, Lagos",
    featured: true,
    images: [
      img("p4", property4, 0, true),
      img("p4", property1, 1),
      img("p4", property2, 2),
    ],
    amenities: [
      { id: "a-p4-1", name: "Residents-only pool deck" },
      { id: "a-p4-2", name: "Chef's kitchen" },
      { id: "a-p4-3", name: "En-suite bedrooms" },
      { id: "a-p4-4", name: "Staff quarters" },
      { id: "a-p4-5", name: "Private entrance" },
      { id: "a-p4-6", name: "Boutique gated development" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Inquiries (mock in-memory store)
// ---------------------------------------------------------------------------

const INQUIRIES: Inquiry[] = [];

export function saveInquiryMock(input: {
  property_id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  source: InquirySource;
}): Inquiry {
  const inquiry: Inquiry = {
    id: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    status: "new",
    created_at: new Date().toISOString(),
    ...input,
  };
  INQUIRIES.push(inquiry);
  return inquiry;
}

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------

export function getPropertyById(id: string): Property | undefined {
  return FEATURED_PROPERTIES.find((p) => p.id === id);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return FEATURED_PROPERTIES.find((p) => p.slug === slug);
}

export function getSimilarProperties(id: string, take = 2): Property[] {
  const src = getPropertyById(id);
  if (!src) return [];
  const others = FEATURED_PROPERTIES.filter((p) => p.id !== id);
  const sameCatAndArea = others.filter(
    (p) => p.category === src.category && p.location_area === src.location_area,
  );
  const sameCat = others.filter(
    (p) => p.category === src.category && !sameCatAndArea.includes(p),
  );
  const rest = others.filter(
    (p) => !sameCatAndArea.includes(p) && !sameCat.includes(p),
  );
  return [...sameCatAndArea, ...sameCat, ...rest].slice(0, take);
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
// Testimonials & FAQs (mock)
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
