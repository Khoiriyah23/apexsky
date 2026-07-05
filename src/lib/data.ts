// Data layer kept separate from presentation so components stay portable
// (SSR loader today, plain SPA fetch tomorrow).
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

export type PropertyCategory = "residential" | "commercial" | "land";
export type ListingType = "sale" | "rent";
export type PropertyStatus =
  | "available"
  | "under_construction"
  | "sold"
  | "let"
  | "reserved";

export interface PropertyDetails {
  built_up_area?: string;
  dimensions?: string;
  carpet_area?: string;
  built_year?: string;
  bedrooms?: number;
  bathrooms?: number;
  balcony_count?: number;
  parking_info?: string;
  land_size?: string;
}

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  category: PropertyCategory;
  listingType: ListingType;
  status: PropertyStatus;
  image: string;
  gallery?: string[];
  description?: string;
  amenities?: string[];
  beds?: number;
  baths?: number;
  sizeSqm?: number;
  details?: PropertyDetails;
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

export const FEATURED_PROPERTIES: Property[] = [
  {
    id: "p1",
    title: "Contemporary 5-Bedroom Duplex",
    location: "Lekki Phase 1, Lagos",
    price: "₦280,000,000",
    category: "residential",
    listingType: "sale",
    status: "available",
    image: property1,
    gallery: [property1, property2, property4],
    description:
      "A statement contemporary duplex on a quiet street in Lekki Phase 1 — floor-to-ceiling glazing, private landscaped garden, and a rooftop terrace with an open view of the lagoon. Finished to a spec normally reserved for private commissions: full smart-home wiring, imported sanitary ware, and an inverter-backed solar array covering essential loads. Titled land (Governor's Consent) with legal file ready for inspection.",
    beds: 5,
    baths: 6,
    sizeSqm: 520,
    details: {
      built_up_area: "520 sqm",
      dimensions: "20 × 26 m",
      carpet_area: "430 sqm",
      built_year: "2024",
      bedrooms: 5,
      bathrooms: 6,
      balcony_count: 3,
      parking_info: "4-car covered garage",
    },
    amenities: [
      "Rooftop terrace",
      "Private landscaped garden",
      "Inverter-backed solar",
      "Smart-home wiring",
      "24/7 estate security",
      "Fibre internet ready",
    ],
  },
  {
    id: "p2",
    title: "Grade-A Commercial Tower",
    location: "Central Business District, Abuja",
    price: "₦4,200,000 / sqm",
    category: "commercial",
    listingType: "rent",
    status: "available",
    image: property2,
    gallery: [property2, property1, property3],
    description:
      "Grade-A office space in Abuja's Central Business District — flexible floor plates, dedicated backup power, ample tenant parking, and a fitted ground-floor lobby. Ideal for corporate HQs, embassies, or professional services firms.",
    sizeSqm: 1800,
    details: {
      built_up_area: "1,800 sqm",
      dimensions: "36 × 50 m",
      carpet_area: "1,540 sqm",
      built_year: "2022",
      bedrooms: 0,
      bathrooms: 12,
      balcony_count: 0,
      parking_info: "40-bay secured parking",
    },
    amenities: [
      "Dedicated backup power",
      "Fitted ground-floor lobby",
      "40-bay secured parking",
      "High-speed lifts",
      "CCTV & 24/7 security",
      "Flexible floor plates",
    ],
  },
  {
    id: "p3",
    title: "Waterfront Land Parcel",
    location: "Ibeju-Lekki, Lagos",
    price: "₦95,000,000",
    category: "land",
    listingType: "sale",
    status: "reserved",
    image: property3,
    gallery: [property3, property4],
    description:
      "A rare 1,000 sqm titled parcel with direct waterfront access along the Ibeju-Lekki corridor. Positioned inside a gated, master-planned enclave with paved access roads, drainage, and perimeter security. C of O in hand, survey plan available.",
    sizeSqm: 1000,
    details: {
      dimensions: "25 × 40 m",
      land_size: "1,000 sqm",
    },
    amenities: [
      "C of O title",
      "Gated master-planned enclave",
      "Paved access roads",
      "Drainage in place",
      "Perimeter security",
      "Direct waterfront access",
    ],
  },
  {
    id: "p4",
    title: "Signature Terrace Residence",
    location: "Ikoyi, Lagos",
    price: "₦18,500,000 / yr",
    category: "residential",
    listingType: "rent",
    status: "under_construction",
    image: property4,
    gallery: [property4, property1, property2],
    description:
      "A four-bedroom terrace inside a boutique Ikoyi development — private entrance, en-suite bedrooms, chef's kitchen, staff quarters, and a residents-only pool deck. Handover Q2 2026; early tenants can influence final fittings.",
    beds: 4,
    baths: 5,
    sizeSqm: 380,
    details: {
      built_up_area: "380 sqm",
      dimensions: "12 × 32 m",
      carpet_area: "310 sqm",
      built_year: "2026 (est.)",
      bedrooms: 4,
      bathrooms: 5,
      balcony_count: 2,
      parking_info: "2-car covered + guest bay",
    },
    amenities: [
      "Residents-only pool deck",
      "Chef's kitchen",
      "En-suite bedrooms",
      "Staff quarters",
      "Private entrance",
      "Boutique gated development",
    ],
  },
];

export function getPropertyById(id: string): Property | undefined {
  return FEATURED_PROPERTIES.find((p) => p.id === id);
}

export function getSimilarProperties(id: string, take = 2): Property[] {
  const src = getPropertyById(id);
  if (!src) return [];
  const others = FEATURED_PROPERTIES.filter((p) => p.id !== id);
  const sameCatAndLoc = others.filter(
    (p) => p.category === src.category && p.location === src.location,
  );
  const sameCat = others.filter(
    (p) => p.category === src.category && !sameCatAndLoc.includes(p),
  );
  const rest = others.filter(
    (p) => !sameCatAndLoc.includes(p) && !sameCat.includes(p),
  );
  return [...sameCatAndLoc, ...sameCat, ...rest].slice(0, take);
}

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
