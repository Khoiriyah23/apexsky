// src/lib/equipment-mapper.ts

import type { Equipment, EquipmentImageRow } from "./equipment";

export const EQUIPMENT_SELECT = "*, equipment_images(*)";

export function mapEquipmentRow(row: any): Equipment {
  const images: EquipmentImageRow[] = (row.equipment_images ?? [])
    .slice()
    .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    reference_number: row.reference_number,
    category: row.category,
    listing_type: row.listing_type,
    status: row.status,
    condition: row.condition ?? null,
    model: row.model ?? null,
    capacity: row.capacity ?? null,
    specifications: row.specifications ?? null,
    location_state: row.location_state ?? null,
    location_city: row.location_city ?? null,
    rental_period_options: row.rental_period_options ?? null,
    operator_available: !!row.operator_available,
    mobilisation_info: row.mobilisation_info ?? null,
    warranty_info: row.warranty_info ?? null,
    delivery_info: row.delivery_info ?? null,
    installation_info: row.installation_info ?? null,
    after_sales_support: row.after_sales_support ?? null,
    description: row.description ?? null,
    cover_image_url: row.cover_image_url ?? null,
    featured: !!row.featured,
    images,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}