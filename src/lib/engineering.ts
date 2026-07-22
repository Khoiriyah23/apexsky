export type EngineeringCategory =
  | "feasibility"
  | "design_planning"
  | "site_investigation"
  | "surveying"
  | "project_management"
  | "construction_supervision"
  | "risk_quality";

export interface EngineeringServiceImage {
  id: string;
  service_id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
}

export interface EngineeringService {
  id: string;
  title: string;
  slug: string;
  category: EngineeringCategory;
  client_problem: string | null;
  scope: string | null;
  process: string | null;
  deliverables: string | null;
  suitable_for: string | null;
  cover_image_url: string | null;
  featured: boolean;
  images: EngineeringServiceImage[];
}

export const ENGINEERING_CATEGORIES: { value: EngineeringCategory; label: string }[] = [
  { value: "feasibility", label: "Feasibility Studies" },
  { value: "design_planning", label: "Design & Planning" },
  { value: "site_investigation", label: "Site Investigation" },
  { value: "surveying", label: "Surveying" },
  { value: "project_management", label: "Project Management" },
  { value: "construction_supervision", label: "Construction Supervision" },
  { value: "risk_quality", label: "Risk & Quality Assurance" },
];

export function categoryLabel(category: EngineeringCategory): string {
  return ENGINEERING_CATEGORIES.find((c) => c.value === category)?.label ?? category;
}

export function engineeringCoverImage(s: EngineeringService): string {
  return s.cover_image_url ?? s.images[0]?.image_url ?? "";
}