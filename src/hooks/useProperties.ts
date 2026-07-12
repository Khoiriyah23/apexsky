import { useQuery, useMutation, useQueryClient, queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { mapPropertyRow, PROPERTY_SELECT } from "@/lib/property-mapper";
import type { Property, Amenity } from "@/lib/data";
import type { PropertyInput } from "@/lib/admin-store"; // reuse existing shape

// ---------------------------------------------------------------------------
// Query option factories — used by both route loaders (for SEO meta tags via
// ensureQueryData) and component hooks (via useQuery), so the fetch logic
// and cache key live in exactly one place.
// ---------------------------------------------------------------------------

export function propertyBySlugQueryOptions(slug: string) {
  return queryOptions({
    queryKey: ["properties", "slug", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("properties")
        .select(PROPERTY_SELECT)
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data ? mapPropertyRow(data) : null;
    },
  });
}

export function similarPropertiesQueryOptions(
  category: string,
  excludeId: string,
  limit = 2,
) {
  return queryOptions({
    queryKey: ["properties", "similar", category, excludeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("properties")
        .select(PROPERTY_SELECT)
        .eq("category", category)
        .neq("id", excludeId)
        .limit(limit);
      if (error) throw error;
      return (data ?? []).map(mapPropertyRow);
    },
  });
}

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

export function useProperties() {
  return useQuery({
    queryKey: ["properties"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("properties")
        .select(PROPERTY_SELECT)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map(mapPropertyRow);
    },
  });
}

export function useFeaturedProperties() {
  return useQuery({
    queryKey: ["properties", "featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("properties")
        .select(PROPERTY_SELECT)
        .eq("featured", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map(mapPropertyRow);
    },
  });
}

export function usePropertyBySlug(slug: string | undefined) {
  return useQuery({
    ...propertyBySlugQueryOptions(slug ?? ""),
    enabled: !!slug,
  });
}

export function useAmenities() {
  return useQuery({
    queryKey: ["amenities"],
    queryFn: async () => {
      const { data, error } = await supabase.from("amenities").select("*").order("name");
      if (error) throw error;
      return data as Amenity[];
    },
  });
}

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

async function writeImagesAndAmenities(propertyId: string, input: PropertyInput) {
  // Replace all images: delete existing rows for this property, insert the current set
  const { error: delImgErr } = await supabase
    .from("property_images")
    .delete()
    .eq("property_id", propertyId);
  if (delImgErr) throw delImgErr;

  if (input.images.length > 0) {
    const { error: insImgErr } = await supabase.from("property_images").insert(
      input.images.map((img, idx) => ({
        property_id: propertyId,
        image_url: img.image_url,
        is_cover: img.is_cover,
        sort_order: idx,
      })),
    );
    if (insImgErr) throw insImgErr;
  }

  // Replace amenity links
  const { error: delAmErr } = await supabase
    .from("property_amenities")
    .delete()
    .eq("property_id", propertyId);
  if (delAmErr) throw delAmErr;

  if (input.amenity_ids.length > 0) {
    const { error: insAmErr } = await supabase.from("property_amenities").insert(
      input.amenity_ids.map((amenity_id) => ({
        property_id: propertyId,
        amenity_id,
      })),
    );
    if (insAmErr) throw insAmErr;
  }
}

export function useCreateProperty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: PropertyInput) => {
      const { images, amenity_ids, ...propertyFields } = input;
      const { data: property, error } = await supabase
        .from("properties")
        .insert({
          ...propertyFields,
          built_year: propertyFields.built_year ? Number(propertyFields.built_year) : null,
        })
        .select()
        .single();
      if (error) throw error;

      await writeImagesAndAmenities(property.id, input);
      return property;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
}

export function useUpdateProperty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: PropertyInput }) => {
      const { images, amenity_ids, ...propertyFields } = input;
      const { error } = await supabase
        .from("properties")
        .update({
          ...propertyFields,
          built_year: propertyFields.built_year ? Number(propertyFields.built_year) : null,
        })
        .eq("id", id);
      if (error) throw error;

      await writeImagesAndAmenities(id, input);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
}

export function useDeleteProperty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      // property_images and property_amenities rows cascade-delete automatically
      // (on delete cascade in the schema), no manual cleanup needed here.
      const { error } = await supabase.from("properties").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
}

export function useToggleFeatured() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, featured }: { id: string; featured: boolean }) => {
      const { error } = await supabase.from("properties").update({ featured }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
}

export function useAddAmenity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      const trimmed = name.trim();
      // Avoid duplicate names (case-insensitive)
      const { data: existing } = await supabase
        .from("amenities")
        .select("*")
        .ilike("name", trimmed)
        .maybeSingle();
      if (existing) return existing as Amenity;

      const { data, error } = await supabase
        .from("amenities")
        .insert({ name: trimmed })
        .select()
        .single();
      if (error) throw error;
      return data as Amenity;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["amenities"] });
    },
  });
}