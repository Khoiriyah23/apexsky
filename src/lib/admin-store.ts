// slugify + PropertyInput are the only pieces of this file still in use —
// everything else was mock-store scaffolding from before real Supabase
// wiring and has been removed.

import type { Property } from "@/lib/data";

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export type PropertyInput = Omit<Property, "id" | "reference_number" | "images" | "amenities"> & {
  images: Array<{ image_url: string; is_cover: boolean; sort_order: number }>;
  amenity_ids: string[];
};