// Lightweight in-memory admin store with a pub/sub hook. Mock-only —
// mirrors the real Supabase schema field names so the wiring is a drop-in
// swap later.

import { useSyncExternalStore } from "react";
import {
  FEATURED_PROPERTIES,
  COMPANY_PROFILE,
  type Property,
  type Inquiry,
  type CompanyProfile,
  type PropertyImage,
  type Amenity,
  type InquiryStatus,
} from "@/lib/data";
import { BLOG_POSTS, BLOG_CATEGORIES, type BlogPost, type BlogComment } from "@/lib/blog";

// ---------------------------------------------------------------------------
// Store scaffolding
// ---------------------------------------------------------------------------

type Listener = () => void;

function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<Listener>();
  return {
    get: () => value,
    set: (next: T | ((prev: T) => T)) => {
      value =
        typeof next === "function" ? (next as (p: T) => T)(value) : next;
      listeners.forEach((l) => l());
    },
    subscribe: (l: Listener) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

function useStore<T>(store: ReturnType<typeof createStore<T>>) {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}

// ---------------------------------------------------------------------------
// Seed inquiries (mock)
// ---------------------------------------------------------------------------

const seedInquiries: Inquiry[] = [
  {
    id: "iq-1",
    property_id: "p1",
    name: "Adaeze Okoro",
    phone: "+2348023456789",
    email: "adaeze@example.com",
    message: "Interested in a virtual walkthrough this weekend.",
    source: "contact_form",
    status: "new",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
  },
  {
    id: "iq-2",
    property_id: "p2",
    name: "Chinedu Balogun",
    phone: "+2347030001122",
    email: "chinedu@example.com",
    message: "Need floor plates for 2 full floors. Budget flexible.",
    source: "whatsapp",
    status: "contacted",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
  },
  {
    id: "iq-3",
    property_id: "p3",
    name: "Ronke Adeyemi",
    phone: "+2348099887766",
    email: "ronke@example.com",
    message: "Is C of O available for inspection this week?",
    source: "contact_form",
    status: "closed",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
  },
];

// ---------------------------------------------------------------------------
// Stores
// ---------------------------------------------------------------------------

const propertiesStore = createStore<Property[]>(FEATURED_PROPERTIES.map((p) => ({ ...p })));
const inquiriesStore = createStore<Inquiry[]>(seedInquiries);
const blogStore = createStore<BlogPost[]>(BLOG_POSTS.map((b) => ({ ...b })));
const commentsStore = createStore<BlogComment[]>([]);
const profileStore = createStore<CompanyProfile>({ ...COMPANY_PROFILE });

// Amenities master list, deduped from seed
const seedAmenities = Array.from(
  new Map(
    FEATURED_PROPERTIES.flatMap((p) => p.amenities).map((a) => [a.name.toLowerCase(), a]),
  ).values(),
);
const amenitiesStore = createStore<Amenity[]>(seedAmenities);

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

export const useAdminProperties = () => useStore(propertiesStore);
export const useAdminInquiries = () => useStore(inquiriesStore);
export const useAdminBlogPosts = () => useStore(blogStore);
export const useAdminComments = () => useStore(commentsStore);
export const useAdminProfile = () => useStore(profileStore);
export const useAdminAmenities = () => useStore(amenitiesStore);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

function id(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

// ---------------------------------------------------------------------------
// Properties CRUD
// ---------------------------------------------------------------------------

export type PropertyInput = Omit<Property, "id" | "reference_number" | "images" | "amenities"> & {
    images: Array<{ image_url: string; is_cover: boolean; sort_order: number }>;
  amenity_ids: string[];
};

function resolveAmenities(ids: string[]): Amenity[] {
  const all = amenitiesStore.get();
  return ids.map((i) => all.find((a) => a.id === i)).filter(Boolean) as Amenity[];
}

export function createProperty(input: PropertyInput) {
  const pid = id("p");
  const property: Property = {
    ...input,
    id: pid,
    reference_number: pid,
    amenities: resolveAmenities(input.amenity_ids),
    images: input.images.map((img, idx) => ({
      id: `${pid}-img-${idx}`,
      property_id: pid,
      image_url: img.image_url,
      is_cover: img.is_cover,
      sort_order: img.sort_order,
    })),
  };
  propertiesStore.set((prev) => [property, ...prev]);
  return property;
}

export function updateProperty(pid: string, input: PropertyInput) {
  propertiesStore.set((prev) =>
    prev.map((p) =>
      p.id === pid
        ? {
            ...input,
            id: pid,
            reference_number: pid,
            amenities: resolveAmenities(input.amenity_ids),
            images: input.images.map((img, idx) => ({
              id: `${pid}-img-${idx}`,
              property_id: pid,
              image_url: img.image_url,
              is_cover: img.is_cover,
              sort_order: img.sort_order,
            })),
          }
        : p,
    ),
  );
}

export function deleteProperty(pid: string) {
  propertiesStore.set((prev) => prev.filter((p) => p.id !== pid));
}

export function togglePropertyFeatured(pid: string) {
  propertiesStore.set((prev) =>
    prev.map((p) => (p.id === pid ? { ...p, featured: !p.featured } : p)),
  );
}

// ---------------------------------------------------------------------------
// Amenities
// ---------------------------------------------------------------------------

export function addAmenity(name: string): Amenity {
  const trimmed = name.trim();
  const existing = amenitiesStore.get().find(
    (a) => a.name.toLowerCase() === trimmed.toLowerCase(),
  );
  if (existing) return existing;
  const amenity: Amenity = { id: id("a"), name: trimmed };
  amenitiesStore.set((prev) => [...prev, amenity]);
  return amenity;
}

// ---------------------------------------------------------------------------
// Inquiries
// ---------------------------------------------------------------------------

export function setInquiryStatus(iid: string, status: InquiryStatus) {
  inquiriesStore.set((prev) => prev.map((i) => (i.id === iid ? { ...i, status } : i)));
}

export function deleteInquiry(iid: string) {
  inquiriesStore.set((prev) => prev.filter((i) => i.id !== iid));
}

// ---------------------------------------------------------------------------
// Blog posts CRUD
// ---------------------------------------------------------------------------

export type BlogPostInput = Omit<BlogPost, "id">;

export function createBlogPost(input: BlogPostInput) {
  const post: BlogPost = { ...input, id: id("b") };
  blogStore.set((prev) => [post, ...prev]);
  return post;
}

export function updateBlogPost(pid: string, input: BlogPostInput) {
  blogStore.set((prev) => prev.map((b) => (b.id === pid ? { ...input, id: pid } : b)));
}

export function deleteBlogPost(pid: string) {
  blogStore.set((prev) => prev.filter((b) => b.id !== pid));
  commentsStore.set((prev) => prev.filter((c) => c.post_id !== pid));
}

// Comments
export function deleteComment(cid: string) {
  commentsStore.set((prev) => prev.filter((c) => c.id !== cid));
}

// Seed a few comments for demo
if (commentsStore.get().length === 0 && BLOG_POSTS[0]) {
  commentsStore.set([
    {
      id: "cm-1",
      post_id: BLOG_POSTS[0].id,
      name: "Tunde A.",
      email: "tunde@example.com",
      message: "Really useful playbook — the title verification section saved me a headache.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    },
    {
      id: "cm-2",
      post_id: BLOG_POSTS[1]?.id ?? BLOG_POSTS[0].id,
      name: "Ifeoma",
      email: "ifeoma@example.com",
      message: "Would love a follow-up piece comparing yields.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString(),
    },
  ]);
}

// ---------------------------------------------------------------------------
// Company profile
// ---------------------------------------------------------------------------

export function updateCompanyProfile(next: CompanyProfile) {
  profileStore.set(next);
}

// ---------------------------------------------------------------------------
// Session (UI-only stub)
// ---------------------------------------------------------------------------

const SESSION_KEY = "apexsky-admin-session";

export function setAdminSession() {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_KEY, "1");
  }
}

export function clearAdminSession() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export function hasAdminSession(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(SESSION_KEY) === "1";
}

// Re-export categories for convenience
export { BLOG_CATEGORIES };
