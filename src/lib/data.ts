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

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  category: PropertyCategory;
  listingType: ListingType;
  status: PropertyStatus;
  image: string;
  beds?: number;
  baths?: number;
  sizeSqm?: number;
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
    beds: 5,
    baths: 6,
    sizeSqm: 520,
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
    sizeSqm: 1800,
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
    sizeSqm: 1000,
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
    beds: 4,
    baths: 5,
    sizeSqm: 380,
  },
];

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
