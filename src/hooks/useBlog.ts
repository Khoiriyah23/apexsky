import { useQuery, useMutation, useQueryClient, queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { mapBlogPostRow } from "@/lib/blog-mapper";
import type { BlogComment } from "@/lib/blog";

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

export function useBlogPosts() {
  return useQuery({
    queryKey: ["blog_posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map(mapBlogPostRow);
    },
  });
}

export function postBySlugQueryOptions(slug: string) {
  return queryOptions({
    queryKey: ["blog_posts", "slug", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data ? mapBlogPostRow(data) : null;
    },
  });
}

export function usePostBySlug(slug: string | undefined) {
  return useQuery({
    ...postBySlugQueryOptions(slug ?? ""),
    enabled: !!slug,
  });
}

// ---------------------------------------------------------------------------
// Mutations — posts
// ---------------------------------------------------------------------------

export type BlogPostInput = {
  title: string;
  slug: string;
  cover_image_url: string;
  excerpt: string;
  content: string;
  category: string;
};

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: BlogPostInput) => {
      const { data, error } = await supabase.from("blog_posts").insert(input).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["blog_posts"] }),
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: BlogPostInput }) => {
      const { error } = await supabase.from("blog_posts").update(input).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["blog_posts"] }),
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blog_posts"] });
      queryClient.invalidateQueries({ queryKey: ["blog_comments"] });
    },
  });
}

// ---------------------------------------------------------------------------
// Comments — public
// ---------------------------------------------------------------------------

export function useCommentsForPost(postId: string | undefined) {
  return useQuery({
    queryKey: ["blog_comments", "post", postId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_comments")
        .select("*")
        .eq("post_id", postId!)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as BlogComment[];
    },
    enabled: !!postId,
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      post_id: string;
      name: string;
      email: string;
      message: string;
    }) => {
      const { data, error } = await supabase
        .from("blog_comments")
        .insert(input)
        .select()
        .single();
      if (error) throw error;
      return data as BlogComment;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["blog_comments", "post", variables.post_id] });
      queryClient.invalidateQueries({ queryKey: ["blog_comments", "admin"] });
    },
  });
}

// ---------------------------------------------------------------------------
// Comments — admin moderation
// ---------------------------------------------------------------------------

export function useAdminComments() {
  return useQuery({
    queryKey: ["blog_comments", "admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_comments")
        .select("*, blog_posts(title)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

export function useDeleteComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("blog_comments").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["blog_comments"] }),
  });
}