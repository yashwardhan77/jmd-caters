/**
 * The shape and size every uploaded photo is cropped to, per section.
 * The website cards use the same aspect ratios (aspect-[4/3] and aspect-video),
 * so what the admin crops is exactly what visitors see.
 */
export type UploadFolder = "gallery" | "packages" | "stalls" | "general";

export interface ImagePreset {
  aspect: number;
  width: number;
  height: number;
  ratioLabel: string;
}

export const IMAGE_PRESETS: Record<UploadFolder, ImagePreset> = {
  gallery: { aspect: 4 / 3, width: 1600, height: 1200, ratioLabel: "4:3" },
  packages: { aspect: 16 / 9, width: 1600, height: 900, ratioLabel: "16:9" },
  stalls: { aspect: 16 / 9, width: 1600, height: 900, ratioLabel: "16:9" },
  general: { aspect: 4 / 3, width: 1600, height: 1200, ratioLabel: "4:3" },
};

/** Largest file the bucket accepts (matches the bucket limit in the migration). */
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

/** Largest original photo we try to open in the browser before shrinking it. */
export const MAX_SOURCE_BYTES = 40 * 1024 * 1024;

/** Below this crop width the photo will look soft on large screens. */
export const LOW_RES_WIDTH = 1000;
