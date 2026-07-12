import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export type CompanyProfileRow = Tables<"company_profile">;

export function useCompanyProfile() {
  return useQuery({
    queryKey: ["company_profile"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("company_profile")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useUpdateCompanyProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: TablesInsert<"company_profile">) => {
      const { data: existing, error: fetchError } = await supabase
        .from("company_profile")
        .select("id")
        .limit(1)
        .maybeSingle();
      if (fetchError) throw fetchError;

      if (existing) {
        const { data, error } = await supabase
          .from("company_profile")
          .update(input)
          .eq("id", existing.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      }
      const { data, error } = await supabase
        .from("company_profile")
        .insert(input)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["company_profile"], data);
    },
  });
}