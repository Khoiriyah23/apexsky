// src/lib/logistics-mapper.ts

import type { LogisticsService, LogisticsServiceImage } from "./logistics";

export const LOGISTICS_SERVICE_SELECT = "*, logistics_service_images(*)";

export function mapLogisticsServiceRow(row: any): LogisticsService {
  const images: LogisticsServiceImage[] = (row.logistics_service_images ?? [])
    .slice()
    .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    client_problem: row.client_problem ?? null,
    scope: row.scope ?? null,
    process: row.process ?? null,
    deliverables: row.deliverables ?? null,
    suitable_for: row.suitable_for ?? null,
    cover_image_url: row.cover_image_url ?? null,
    featured: !!row.featured,
    images,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}