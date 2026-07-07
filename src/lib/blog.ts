// Mock blog data. Field names mirror the real (external) Supabase schema —
// blog_posts (id, title, slug, cover_image_url, excerpt, content, category)
// and blog_comments (id, post_id, name, email, message).

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import heroAbout from "@/assets/hero-about.jpg";
import heroHome from "@/assets/hero-home.jpg";

export type BlogCategory =
  | "Investment Insights"
  | "Diaspora Guide"
  | "Market Trends"
  | "Legal Guidance"
  | "Property Management"
  | "Community Spotlight";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  cover_image_url: string;
  excerpt: string;
  content: string; // paragraphs joined with \n\n
  category: BlogCategory;
  // Presentation-only extras (not in the schema):
  date: string;
  pullQuote?: string;
}

export interface BlogComment {
  id: string;
  post_id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Investment Insights",
  "Diaspora Guide",
  "Market Trends",
  "Legal Guidance",
  "Property Management",
  "Community Spotlight",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    slug: "diaspora-buyers-guide-nigeria",
    title: "A Diaspora Buyer's Playbook for Nigerian Real Estate in 2026",
    excerpt:
      "Buying property in Nigeria from London, Houston, or Toronto is common now — but the process still trips up first-timers. Here's the field-tested playbook we use with our diaspora clients.",
    category: "Diaspora Guide",
    date: "Jun 28, 2026",
    cover_image_url: property1,
    content: [
      "Buying property in Nigeria from abroad has moved from rare to routine. Every month we close deals with clients in London, Houston, Toronto, and Dubai who never physically touch the property until move-in day. The mechanics work — but only if you know the pitfalls.",
      "The first mistake diaspora buyers make is trusting a WhatsApp photo. Any serious purchase in Lagos, Abuja, or Port Harcourt starts with an in-person walkthrough by someone whose incentives are aligned with yours. That means a paid inspector or a registered agent representing you as buyer, not the seller.",
      "The second is skipping title verification. C of O, Governor's Consent, Deed of Assignment, gazetted family land — each carries a different risk profile. Get a Nigerian real-estate lawyer to pull the file at the state land registry before any deposit changes hands.",
      "The third is transferring funds without a written payment schedule. Structured payments tied to milestones (deposit on signing, balance on title transfer) protect both sides and are standard practice with reputable developers.",
    ].join("\n\n"),
    pullQuote:
      "The single biggest predictor of a smooth diaspora purchase is whether the buyer paid for independent title verification before wiring any funds.",
  },
  {
    id: "b2",
    slug: "lekki-vs-ibeju-lekki-2026",
    title: "Lekki vs Ibeju-Lekki: Where Should You Put Your Next Naira?",
    excerpt:
      "Both corridors get lumped together in property listings, but they're at completely different points in the growth curve. Here's how we advise clients on choosing between the two.",
    category: "Investment Insights",
    date: "Jun 14, 2026",
    cover_image_url: property2,
    content: [
      "Lekki Phase 1 is a mature market — infrastructure in place, prices reflecting it, and yields compressed to the 4–6% range for residential rentals. You are buying quality of life and capital preservation.",
      "Ibeju-Lekki is a frontier market. The Dangote Refinery, Lekki Deep Sea Port, and Lekki Free Trade Zone have pulled institutional attention east, and land that traded for ₦8m per plot in 2019 now clears ₦40m+ inside master-planned estates. Yields on completed rentals are thinner, but land banking has produced 3–5x returns for early movers.",
      "The right answer depends on your horizon. Under three years, Lekki Phase 1 residential is the safer trade. Five to ten years with tolerance for illiquidity, titled Ibeju-Lekki land inside a gated, gazetted estate has been our highest-return recommendation.",
    ].join("\n\n"),
  },
  {
    id: "b3",
    slug: "verifying-land-title-nigeria",
    title: "The Five Documents That Decide Whether a Nigerian Land Deal Is Real",
    excerpt:
      "Land fraud in Nigeria isn't usually dramatic — it's a missing signature, an unregistered assignment, an omitted survey. Here are the five documents we check on every acquisition.",
    category: "Legal Guidance",
    date: "May 30, 2026",
    cover_image_url: property3,
    content: [
      "Certificate of Occupancy (C of O). Issued by the state governor. Confirms the holder's right to occupy the land for 99 years. Always verify the C of O number at the state land registry — forged C of Os are the single most common fraud pattern.",
      "Governor's Consent. Required whenever land already covered by a C of O changes hands. A sale without Governor's Consent is legally incomplete, even if the deed is signed and money has moved.",
      "Deed of Assignment. The instrument that actually transfers title from seller to buyer. Must be stamped and registered.",
      "Survey Plan. Registered with the Office of the Surveyor-General. Confirms the exact coordinates of the parcel and flags whether it falls inside government-acquired land.",
      "Receipt and Contract of Sale. Simple, but skipped surprisingly often. Get both, signed by both parties, before wiring any final tranche.",
    ].join("\n\n"),
    pullQuote:
      "A property with four of these five documents is not almost safe — it's a deal we walk away from.",
  },
  {
    id: "b4",
    slug: "rental-yields-lagos-abuja-2026",
    title: "Rental Yields Across Lagos and Abuja: What the Numbers Actually Say",
    excerpt:
      "We pulled two years of our own rental data across Lagos and Abuja to see where the real yields are — not the marketing brochure figures.",
    category: "Market Trends",
    date: "May 18, 2026",
    cover_image_url: property4,
    content: [
      "Short-let apartments in Lekki Phase 1 and Victoria Island headline at 12–15% gross yield, but net of service charge, agency fees, and voids they land closer to 7–9%. Still strong, but not the 15% story.",
      "Long-let residential in Ikoyi and Maitama sits at 4–6% gross. Lower cash-on-cash, but capital preservation and near-zero voids for well-finished stock.",
      "Grade-A office in Abuja's CBD has recovered to 8–10% net for landlords with strong tenant covenants — better than most people expect and better than the equivalent Lagos product right now.",
      "The consistent pattern: yield follows management quality. Poorly managed short-lets lose 30% of nominal revenue to voids and damage. That's why we bundle management with acquisitions for out-of-country landlords.",
    ].join("\n\n"),
  },
  {
    id: "b5",
    slug: "property-management-what-included",
    title: "What 'Property Management' Actually Covers — And What It Doesn't",
    excerpt:
      "Not every management contract in Nigeria means the same thing. Here's what our service actually includes, so you can compare like-for-like.",
    category: "Property Management",
    date: "May 04, 2026",
    cover_image_url: heroAbout,
    content: [
      "Tenant sourcing and vetting. We advertise, screen, run reference checks, and only present shortlisted tenants for your final approval.",
      "Rent collection. Direct to a landlord-designated account, with a monthly statement.",
      "Maintenance coordination. We hold a vetted panel of plumbers, electricians, and general contractors. Emergency callouts within 24 hours.",
      "Statutory compliance. LUC, tenement rates, and estate levies handled on your behalf with receipts filed.",
      "Quarterly reporting. Occupancy, arrears, maintenance log, and next-quarter outlook — one document, plain English.",
      "What is not included by default: major capital works, insurance premiums, and legal action against defaulting tenants. Those are quoted separately when needed.",
    ].join("\n\n"),
  },
  {
    id: "b6",
    slug: "abuja-cbd-office-market-2026",
    title: "Inside Abuja's Grade-A Office Market: A Quiet Recovery",
    excerpt:
      "After a soft two years, corporate demand for Grade-A office space in Abuja's CBD is back. Here's what's driving it and which buildings are seeing traction.",
    category: "Market Trends",
    date: "Apr 22, 2026",
    cover_image_url: heroHome,
    content: [
      "The federal reforms of the last 18 months have brought embassies, NGOs, and professional-services firms back into the market for well-specified space. Occupancy in Grade-A CBD stock has moved from ~72% at the start of 2025 to ~88% today.",
      "Rents have not moved as sharply as occupancy — landlords are locking in three-to-five-year covenants rather than pushing headline rates. Good news for tenants signing now.",
      "The buildings seeing the most enquiry are the ones with reliable backup power, fitted ground-floor lobbies, and secured parking. Fittings matter more than location within the CBD.",
    ].join("\n\n"),
  },
];

export function contentParagraphs(post: BlogPost): string[] {
  return post.content.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getLatestPosts(excludeSlug?: string, take = 3): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.slug !== excludeSlug).slice(0, take);
}

// ---------------------------------------------------------------------------
// Comments (mock in-memory store)
// ---------------------------------------------------------------------------

const COMMENTS: BlogComment[] = [];

export function getCommentsForPost(post_id: string): BlogComment[] {
  return COMMENTS.filter((c) => c.post_id === post_id).sort(
    (a, b) => (a.created_at < b.created_at ? 1 : -1),
  );
}

export function saveCommentMock(input: {
  post_id: string;
  name: string;
  email: string;
  message: string;
}): BlogComment {
  const comment: BlogComment = {
    id: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    created_at: new Date().toISOString(),
    ...input,
  };
  COMMENTS.push(comment);
  return comment;
}
