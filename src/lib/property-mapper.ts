import type { Property, PropertyImage, Amenity } from "@/lib/data";

// Shape returned by our Supabase select with joins:
// .select("*, property_images(*), property_amenities(amenities(*))")
type JoinedPropertyRow = {
  id: string;
  title: string;
  slug: string;
  reference_number: string;
  description: string | null;
  category: string;
  listing_type: string;
  status: string;
  price: number;
  price_currency: string;
  price_period: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  land_size: number | null;
  building_size: number | null;
  built_up_area: string | null;
  dimensions: string | null;
  carpet_area: string | null;
  built_year: number | null;
  balcony_count: number | null;
  parking_info: string | null;
  location_state: string;
  location_city: string | null;
  location_area: string | null;
  full_address: string | null;
  featured: boolean;
  property_images: PropertyImage[] | null;
  property_amenities: { amenities: Amenity | null }[] | null;
};

export function mapPropertyRow(row: JoinedPropertyRow): Property {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    reference_number: row.reference_number,
    description: row.description ?? "",
    category: row.category as Property["category"],
    listing_type: row.listing_type as Property["listing_type"],
    status: row.status as Property["status"],
    price: row.price,
    price_currency: row.price_currency,
    price_period: row.price_period as Property["price_period"],
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    land_size: row.land_size,
    building_size: row.building_size,
    built_up_area: row.built_up_area,
    dimensions: row.dimensions,
    carpet_area: row.carpet_area,
    // DB stores built_year as a number; the app's Property type uses string for display flexibility.
    built_year: row.built_year != null ? String(row.built_year) : null,
    balcony_count: row.balcony_count,
    parking_info: row.parking_info,
    location_state: row.location_state,
    location_city: row.location_city ?? "",
    location_area: row.location_area ?? "",
    full_address: row.full_address ?? "",
    featured: row.featured,
    images: (row.property_images ?? []).slice().sort((a, b) => a.sort_order - b.sort_order),
    amenities: (row.property_amenities ?? [])
      .map((pa) => pa.amenities)
      .filter((a): a is Amenity => a != null),
  };
}

export const PROPERTY_SELECT = "*, property_images(*), property_amenities(amenities(*))";