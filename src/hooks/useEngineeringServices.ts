import { useQuery, useMutation, useQueryClient, queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { mapEngineeringServiceRow, ENGINEERING_SERVICE_SELECT } from "@/lib/engineering-mapper";
import type { EngineeringService } from "@/lib/engineering";

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

export function useEngineeringServices() {
  return useQuery({
    queryKey: ["engineering_services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("engineering_services")
        .select(ENGINEERING_SERVICE_SELECT)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map(mapEngineeringServiceRow);
    },
  });
}

export function engineeringServiceBySlugQueryOptions(slug: string) {
  return queryOptions({
    queryKey: ["engineering_services", "slug", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("engineering_services")
        .select(ENGINEERING_SERVICE_SELECT)
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data ? mapEngineeringServiceRow(data) : null;
    },
  });
}

export function useEngineeringServiceBySlug(slug: string | undefined) {
  return useQuery({
    ...engineeringServiceBySlugQueryOptions(slug ?? ""),
    enabled: !!slug,
  });
}

export function similarEngineeringServicesQueryOptions(category: string, excludeId: string, limit = 3) {
  return queryOptions({
    queryKey: ["engineering_services", "similar", category, excludeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("engineering_services")
        .select(ENGINEERING_SERVICE_SELECT)
        .eq("category", category)
        .neq("id", excludeId)
        .limit(limit);
      if (error) throw error;
      return (data ?? []).map(mapEngineeringServiceRow);
    },
  });
}

// ---------------------------------------------------------------------------
// Mutations (used by admin CRUD, built in a later step)
// ---------------------------------------------------------------------------

export type EngineeringServiceInput = Omit<EngineeringService, "id" | "images"> & {
  images: Array<{ image_url: string; caption: string | null; sort_order: number }>;
};

async function writeImages(serviceId: string, images: EngineeringServiceInput["images"]) {
  const { error: delErr } = await supabase
    .from("engineering_service_images")
    .delete()
    .eq("service_id", serviceId);
  if (delErr) throw delErr;

  if (images.length > 0) {
    const { error: insErr } = await supabase.from("engineering_service_images").insert(
      images.map((img, idx) => ({
        service_id: serviceId,
        image_url: img.image_url,
        caption: img.caption,
        sort_order: idx,
      })),
    );
    if (insErr) throw insErr;
  }
}

export function useCreateEngineeringService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: EngineeringServiceInput) => {
      const { images, ...fields } = input;
      const { data: service, error } = await supabase
        .from("engineering_services")
        .insert(fields)
        .select()
        .single();
      if (error) throw error;
      await writeImages(service.id, images);
      return service;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["engineering_services"] }),
  });
}

export function useUpdateEngineeringService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: EngineeringServiceInput }) => {
      const { images, ...fields } = input;
      const { error } = await supabase.from("engineering_services").update(fields).eq("id", id);
      if (error) throw error;
      await writeImages(id, images);
      return id;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["engineering_services"] }),
  });
}

export function useDeleteEngineeringService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("engineering_services").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["engineering_services"] }),
  });
}