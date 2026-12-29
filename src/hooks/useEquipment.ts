// src/hooks/useEquipment.ts

import { useQuery, useMutation, useQueryClient, queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { mapEquipmentRow, EQUIPMENT_SELECT } from "@/lib/equipment-mapper";
import type { Equipment, EquipmentListingType } from "@/lib/equipment";

type EquipmentImageInput = {
  image_url: string;
  is_cover: boolean;
  sort_order: number;
};

type EquipmentFields = Omit<
  Equipment,
  "id" | "created_at" | "updated_at" | "images" | "reference_number"
>;

type EquipmentCreateInput = Partial<EquipmentFields> & {
  name: string;
  slug: string;
  category: Equipment["category"];
  listing_type: Equipment["listing_type"];
  images?: EquipmentImageInput[];
};

export function useEquipmentList(listingType?: EquipmentListingType) {
  return useQuery({
    queryKey: ["equipment", "list", listingType ?? "all"],
    queryFn: async () => {
      let query = supabase
        .from("equipment")
        .select(EQUIPMENT_SELECT)
        .order("created_at", { ascending: false });

      if (listingType) {
        query = query.eq("listing_type", listingType);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []).map(mapEquipmentRow);
    },
  });
}

export function equipmentBySlugQueryOptions(slug: string) {
  return queryOptions({
    queryKey: ["equipment", "slug", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("equipment")
        .select(EQUIPMENT_SELECT)
        .eq("slug", slug)
        .single();
      if (error) throw error;
      return mapEquipmentRow(data);
    },
  });
}

export function useEquipmentBySlug(slug: string) {
  return useQuery(equipmentBySlugQueryOptions(slug));
}

export function similarEquipmentQueryOptions(category: string, excludeId: string) {
  return queryOptions({
    queryKey: ["equipment", "similar", category, excludeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("equipment")
        .select(EQUIPMENT_SELECT)
        .eq("category", category)
        .neq("id", excludeId)
        .limit(3);
      if (error) throw error;
      return (data ?? []).map(mapEquipmentRow);
    },
  });
}

export function useSimilarEquipment(category: string, excludeId: string) {
  return useQuery(similarEquipmentQueryOptions(category, excludeId));
}

async function saveEquipmentImages(equipmentId: string, images: EquipmentImageInput[]) {
  // Replace-all pattern: clear existing rows then re-insert, same as Properties/Engineering admin forms
  const { error: deleteError } = await supabase
    .from("equipment_images")
    .delete()
    .eq("equipment_id", equipmentId);
  if (deleteError) throw deleteError;

  if (images.length === 0) return;

  const rows = images.map((img) => ({ ...img, equipment_id: equipmentId }));
  const { error: insertError } = await supabase.from("equipment_images").insert(rows);
  if (insertError) throw insertError;
}

export function useCreateEquipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: EquipmentCreateInput) => {
      const { images, ...equipmentInput } = input;
      const { data, error } = await supabase
        .from("equipment")
        .insert(equipmentInput)
        .select()
        .single();
      if (error) throw error;

      if (images && images.length > 0) {
        await saveEquipmentImages(data.id, images);
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["equipment"] });
    },
  });
}

export function useUpdateEquipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      images,
      ...equipmentInput
    }: Partial<EquipmentFields> & { id: string; images?: EquipmentImageInput[] }) => {
      const { data, error } = await supabase
        .from("equipment")
        .update(equipmentInput)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;

      if (images) {
        await saveEquipmentImages(id, images);
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["equipment"] });
    },
  });
}

export function useDeleteEquipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("equipment").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["equipment"] });
    },
  });
}