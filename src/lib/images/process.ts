"use client";

import { MAX_UPLOAD_BYTES } from "./presets";

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Opens the photo the way the browser shows it (phone rotation applied). */
export async function openImage(file: Blob): Promise<ImageBitmap> {
  return createImageBitmap(file, { imageOrientation: "from-image" });
}

function encode(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/**
 * Cuts the chosen area out of the photo, shrinks it to at most `maxWidth`
 * pixels wide (never enlarges) and saves it as WebP, or JPEG where the
 * browser cannot write WebP. Quality steps down until it fits the bucket limit.
 */
export async function cropAndCompress(file: Blob, area: CropArea, maxWidth: number): Promise<Blob> {
  const bitmap = await openImage(file);
  const canvas = document.createElement("canvas");
  try {
    const scale = Math.min(1, maxWidth / area.width);
    canvas.width = Math.max(1, Math.round(area.width * scale));
    canvas.height = Math.max(1, Math.round(area.height * scale));

    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("This browser cannot process photos.");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#ffffff"; // transparent PNGs get a white background
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, area.x, area.y, area.width, area.height, 0, 0, canvas.width, canvas.height);
  } finally {
    bitmap.close();
  }

  for (const quality of [0.85, 0.75, 0.65, 0.55]) {
    let blob = await encode(canvas, "image/webp", quality);
    if (!blob || blob.type !== "image/webp") blob = await encode(canvas, "image/jpeg", quality);
    if (!blob) throw new Error("Could not process this photo.");
    if (blob.size <= MAX_UPLOAD_BYTES) return blob;
  }
  throw new Error("This photo is too detailed to compress under 5 MB. Please try another one.");
}
