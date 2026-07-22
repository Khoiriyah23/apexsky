// src/lib/equipment.ts

export type EquipmentCategory =
  | "flatbed"
  | "lowbed"
  | "barge"
  | "forklift"
  | "crane"
  | "lifting_equipment"
  | "generator"
  | "empty_handler"
  | "reach_stacker"
  | "other";

export type EquipmentListingType = "rental" | "sale";

export type EquipmentStatus =
  | "available"
  | "unavailable"
  | "under_maintenance"
  | "sold";

export type EquipmentCondition = "new" | "used";

export interface EquipmentImageRow {
  id: string;
  equipment_id: string;
  image_url: string;
  is_cover: boolean;
  sort_order: number;
}

export interface Equipment {
  id: string;
  name: string;
  slug: string;
  reference_number: string;
  category: EquipmentCategory;
  listing_type: EquipmentListingType;
  status: EquipmentStatus;
  condition: EquipmentCondition | null;
  model: string | null;
  capacity: string | null;
  specifications: string | null;
  location_state: string | null;
  location_city: string | null;
  rental_period_options: string | null;
  operator_available: boolean;
  mobilisation_info: string | null;
  warranty_info: string | null;
  delivery_info: string | null;
  installation_info: string | null;
  after_sales_support: string | null;
  description: string | null;
  cover_image_url: string | null;
  featured: boolean;
  images: EquipmentImageRow[];
  created_at: string;
  updated_at: string;
}

export const EQUIPMENT_CATEGORIES: { value: EquipmentCategory; label: string }[] = [
  { value: "flatbed", label: "Flatbed" },
  { value: "lowbed", label: "Lowbed" },
  { value: "barge", label: "Barge" },
  { value: "forklift", label: "Forklift" },
  { value: "crane", label: "Crane" },
  { value: "lifting_equipment", label: "Lifting Equipment" },
  { value: "generator", label: "Generator" },
  { value: "empty_handler", label: "Empty Handler" },
  { value: "reach_stacker", label: "Reach Stacker" },
  { value: "other", label: "Other" },
];

export function categoryLabel(category: EquipmentCategory): string {
  return EQUIPMENT_CATEGORIES.find((c) => c.value === category)?.label ?? category;
}

export const EQUIPMENT_STATUS_LABEL: Record<EquipmentStatus, string> = {
  available: "Available",
  unavailable: "Unavailable",
  under_maintenance: "Under Maintenance",
  sold: "Sold",
};

export const EQUIPMENT_STATUS_STYLES: Record<EquipmentStatus, string> = {
  available: "bg-emerald-100 text-emerald-800 border-emerald-200",
  unavailable: "bg-gray-100 text-gray-700 border-gray-200",
  under_maintenance: "bg-amber-100 text-amber-800 border-amber-200",
  sold: "bg-red-100 text-red-800 border-red-200",
};

export const EQUIPMENT_CONDITION_LABEL: Record<EquipmentCondition, string> = {
  new: "New",
  used: "Used",
};

export function equipmentCoverImage(equipment: Equipment): string | null {
  if (equipment.cover_image_url) return equipment.cover_image_url;
  if (!equipment.images || equipment.images.length === 0) return null;
  const cover = equipment.images.find((img) => img.is_cover);
  return cover ? cover.image_url : equipment.images[0].image_url;
}

export function equipmentLocationLabel(equipment: Equipment): string {
  const parts = [equipment.location_city, equipment.location_state].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "Location on request";
}