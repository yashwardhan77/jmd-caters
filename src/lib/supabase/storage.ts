import { supabase, isSupabaseConfigured } from "./client";

export const BUCKET_NAME = "jmd-media";

/**
 * Upload an image file directly to Supabase Storage bucket
 * Returns the public accessible URL
 */
export async function uploadImageToSupabase(
  file: File,
  folder: "gallery" | "packages" | "banners" | "general" = "general"
): Promise<{ url: string | null; error?: string }> {
  // If Supabase is not configured, create a local object URL / base64 for immediate preview
  if (!isSupabaseConfigured || !supabase) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve({ url: reader.result as string });
      };
      reader.onerror = () => {
        resolve({ url: null, error: "Failed to read local image file" });
      };
      reader.readAsDataURL(file);
    });
  }

  try {
    const fileExt = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

    // Upload to bucket
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: true,
      });

    if (error) {
      console.warn("Supabase bucket upload error:", error);
      // Try fallback to base64 if bucket doesn't exist yet
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve({ url: reader.result as string, error: error.message });
        };
        reader.readAsDataURL(file);
      });
    }

    // Get public URL
    const { data: publicData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName);

    return { url: publicData.publicUrl };
  } catch (err: any) {
    console.error("Storage upload exception:", err);
    return { url: null, error: err.message || "Failed to upload image" };
  }
}
