// src/lib/logistics.ts

export type LogisticsCategory =
  | "sea_freight"
  | "air_freight"
  | "road_transport"
  | "clearing"
  | "groupage"
  | "door_to_door"
  | "multimodal_transport"
  | "warehousing"
  | "distribution"
  | "project_cargo";

export interface LogisticsServiceImage {
  id: string;
  service_id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
}

export interface LogisticsService {
  id: string;
  title: string;
  slug: string;
  category: LogisticsCategory;
  client_problem: string | null;
  scope: string | null;
  process: string | null;
  deliverables: string | null;
  suitable_for: string | null;
  cover_image_url: string | null;
  featured: boolean;
  images: LogisticsServiceImage[];
  created_at: string;
  updated_at: string;
}

export const LOGISTICS_CATEGORIES: { value: LogisticsCategory; label: string }[] = [
  { value: "sea_freight", label: "Sea Freight" },
  { value: "air_freight", label: "Air Freight" },
  { value: "road_transport", label: "Road Transport" },
  { value: "clearing", label: "Clearing" },
  { value: "groupage", label: "Groupage" },
  { value: "door_to_door", label: "Door-to-Door" },
  { value: "multimodal_transport", label: "Multimodal Transport" },
  { value: "warehousing", label: "Warehousing" },
  { value: "distribution", label: "Distribution" },
  { value: "project_cargo", label: "Project Cargo" },
];

export function categoryLabel(category: LogisticsCategory): string {
  return LOGISTICS_CATEGORIES.find((c) => c.value === category)?.label ?? category;
}

export function logisticsCoverImage(service: LogisticsService): string | null {
  if (service.cover_image_url) return service.cover_image_url;
  if (!service.images || service.images.length === 0) return null;
  return service.images[0].image_url;
}