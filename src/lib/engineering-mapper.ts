import type { EngineeringService, EngineeringServiceImage } from "@/lib/engineering";

type JoinedRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
  client_problem: string | null;
  scope: string | null;
  process: string | null;
  deliverables: string | null;
  suitable_for: string | null;
  cover_image_url: string | null;
  featured: boolean;
  engineering_service_images: EngineeringServiceImage[] | null;
};

export function mapEngineeringServiceRow(row: JoinedRow): EngineeringService {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category as EngineeringService["category"],
    client_problem: row.client_problem,
    scope: row.scope,
    process: row.process,
    deliverables: row.deliverables,
    suitable_for: row.suitable_for,
    cover_image_url: row.cover_image_url,
    featured: row.featured,
    images: (row.engineering_service_images ?? [])
      .slice()
      .sort((a, b) => a.sort_order - b.sort_order),
  };
}

export const ENGINEERING_SERVICE_SELECT = "*, engineering_service_images(*)";