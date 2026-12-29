// src/hooks/useLogisticsServices.ts

import { useQuery, useMutation, useQueryClient, queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { mapLogisticsServiceRow, LOGISTICS_SERVICE_SELECT } from "@/lib/logistics-mapper";
import type { LogisticsCategory } from "@/lib/logistics";

export type LogisticsServiceImageInput = {
  image_url: string;
  caption: string | null;
  sort_order: number;
};

export type LogisticsServiceInput = {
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
  images: LogisticsServiceImageInput[];
};

export function useLogisticsServices() {
  return useQuery({
    queryKey: ["logistics-services", "list"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("logistics_services")
        .select(LOGISTICS_SERVICE_SELECT)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map(mapLogisticsServiceRow);
    },
  });
}

export function logisticsServiceBySlugQueryOptions(slug: string) {
  return queryOptions({
    queryKey: ["logistics-services", "slug", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("logistics_services")
        .select(LOGISTICS_SERVICE_SELECT)
        .eq("slug", slug)
        .single();
      if (error) throw error;
      return mapLogisticsServiceRow(data);
    },
  });
}

export function useLogisticsServiceBySlug(slug: string) {
  return useQuery(logisticsServiceBySlugQueryOptions(slug));
}

export function similarLogisticsServicesQueryOptions(
  category: string,
  excludeId: string,
  limit = 3,
) {
  return queryOptions({
    queryKey: ["logistics-services", "similar", category, excludeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("logistics_services")
        .select(LOGISTICS_SERVICE_SELECT)
        .eq("category", category)
        .neq("id", excludeId)
        .limit(limit);
      if (error) throw error;
      return (data ?? []).map(mapLogisticsServiceRow);
    },
  });
}

async function saveLogisticsServiceImages(
  serviceId: string,
  images: LogisticsServiceImageInput[],
) {
  const { error: deleteError } = await supabase
    .from("logistics_service_images")
    .delete()
    .eq("service_id", serviceId);
  if (deleteError) throw deleteError;

  if (images.length === 0) return;

  const rows = images.map((img) => ({ ...img, service_id: serviceId }));
  const { error: insertError } = await supabase.from("logistics_service_images").insert(rows);
  if (insertError) throw insertError;
}

export function useCreateLogisticsService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: LogisticsServiceInput) => {
      const { images, ...serviceInput } = input;
      const { data, error } = await supabase
        .from("logistics_services")
        .insert(serviceInput)
        .select()
        .single();
      if (error) throw error;

      if (images.length > 0) {
        await saveLogisticsServiceImages(data.id, images);
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["logistics-services"] });
    },
  });
}

export function useUpdateLogisticsService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: LogisticsServiceInput }) => {
      const { images, ...serviceInput } = input;
      const { data, error } = await supabase
        .from("logistics_services")
        .update(serviceInput)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;

      await saveLogisticsServiceImages(id, images);

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["logistics-services"] });
    },
  });
}

export function useDeleteLogisticsService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("logistics_services").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["logistics-services"] });
    },
  });
}