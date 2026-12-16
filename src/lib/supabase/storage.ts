"use client";

import { createBrowserSupabase } from "./browser";
import { MAX_UPLOAD_BYTES, type UploadFolder } from "@/lib/images/presets";

export const BUCKET_NAME = "jmd-media";
const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

/**
 * Uploads an already cropped and compressed photo to the Supabase bucket.
 * The storage rules only accept uploads from signed-in admins.
 */
export async function uploadImageToSupabase(
  image: Blob,
  folder: UploadFolder = "general"
): Promise<{ url: string | null; error?: string }> {
  const ext = EXTENSIONS[image.type];
  if (!ext) {
    return { url: null, error: "Please choose a JPG, PNG, WebP or AVIF image." };
  }
  if (image.size > MAX_UPLOAD_BYTES) {
    return { url: null, error: "This photo is larger than 5 MB. Please choose a smaller one." };
  }

  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const supabase = createBrowserSupabase();
  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(path, image, { cacheControl: "31536000", upsert: false, contentType: image.type });
  if (error) {
    console.error("Image upload failed:", error.message);
    return { url: null, error: "Upload failed. Please sign in again and retry." };
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(path);
  return { url: data.publicUrl };
}
