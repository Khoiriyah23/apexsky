import { supabase } from "@/integrations/supabase/client";

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2MB per file

export async function uploadImage(file: File, folder: string): Promise<string> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    throw new Error(
      `"${file.name}" is ${sizeMb}MB — please use an image under 2MB. Try compressing it first.`,
    );
  }

  const ext = file.name.split(".").pop();
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("property-images")
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("property-images").getPublicUrl(path);
  return data.publicUrl;
}