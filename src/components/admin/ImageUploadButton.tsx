"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Cropper, { type Area } from "react-easy-crop";
import { AlertTriangle, Crop, Loader2, Upload, X, ZoomIn } from "lucide-react";
import {
  IMAGE_PRESETS,
  LOW_RES_WIDTH,
  MAX_SOURCE_BYTES,
  type UploadFolder,
} from "@/lib/images/presets";
import { cropAndCompress, openImage } from "@/lib/images/process";
import { uploadImageToSupabase } from "@/lib/supabase/storage";

interface Props {
  folder: UploadFolder;
  onUploaded: (url: string) => void;
  label?: string;
}

interface Selected {
  file: File;
  previewUrl: string;
}

/**
 * Upload button for the admin console: pick a photo, crop it to the section's
 * shape, and it is shrunk + converted to WebP in the browser before upload.
 */
export default function ImageUploadButton({ folder, onUploaded, label = "Upload" }: Props) {
  const preset = IMAGE_PRESETS[folder];
  const [selected, setSelected] = useState<Selected | null>(null);
  const [checking, setChecking] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const close = () => {
    if (selected) URL.revokeObjectURL(selected.previewUrl);
    setSelected(null);
    setArea(null);
    setError("");
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow choosing the same file again
    if (!file) return;

    if (file.size > MAX_SOURCE_BYTES) {
      alert("This photo is larger than 40 MB. Please choose a smaller one.");
      return;
    }
    setChecking(true);
    try {
      (await openImage(file)).close(); // confirms the browser can read this format
    } catch {
      alert(
        "This photo format can't be opened in this browser (often iPhone HEIC photos). " +
          "Please choose a JPG or PNG, or share the photo as 'Most Compatible'."
      );
      return;
    } finally {
      setChecking(false);
    }

    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setArea(null);
    setError("");
    setSelected({ file, previewUrl: URL.createObjectURL(file) });
  };

  const handleConfirm = async () => {
    if (!selected || !area) return;
    setBusy(true);
    setError("");
    try {
      const image = await cropAndCompress(selected.file, area, preset.width);
      const res = await uploadImageToSupabase(image, folder);
      if (!res.url) {
        setError(res.error || "Upload failed.");
        return;
      }
      onUploaded(res.url);
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not process this photo.");
    } finally {
      setBusy(false);
    }
  };

  const lowRes = area !== null && area.width < LOW_RES_WIDTH;

  return (
    <>
      <label
        className={`px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-1 shrink-0 font-semibold ${
          checking || busy ? "opacity-60 pointer-events-none" : "cursor-pointer"
        }`}
        title={`Photo will be cropped to ${preset.ratioLabel}`}
      >
        {checking ? (
          <Loader2 className="w-3.5 h-3.5 text-[#C9A84C] animate-spin" />
        ) : (
          <Upload className="w-3.5 h-3.5 text-[#C9A84C]" />
        )}
        <span>{checking ? "Opening..." : label}</span>
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </label>

      {selected &&
        createPortal(
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4 bg-black/90">
            <div className="w-full max-w-3xl max-h-[95dvh] overflow-y-auto rounded-2xl bg-[#240808] border border-[#C9A84C]/40 shadow-2xl text-sm text-white">
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
                <div className="flex items-center gap-2 font-royal text-lg font-bold text-[#F5E6B3]">
                  <Crop className="w-4 h-4 text-[#C9A84C]" />
                  Crop photo ({preset.ratioLabel})
                </div>
                <button
                  type="button"
                  onClick={close}
                  disabled={busy}
                  className="p-1.5 rounded-lg hover:bg-white/10"
                  aria-label="Cancel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative h-[50dvh] min-h-56 bg-black">
                <Cropper
                  image={selected.previewUrl}
                  crop={crop}
                  zoom={zoom}
                  aspect={preset.aspect}
                  maxZoom={4}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={(_, pixels) => setArea(pixels)}
                  showGrid
                />
              </div>

              <div className="px-5 py-4 space-y-3">
                <div className="flex items-center gap-3">
                  <ZoomIn className="w-4 h-4 text-[#C9A84C] shrink-0" />
                  <input
                    type="range"
                    min={1}
                    max={4}
                    step={0.01}
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="w-full accent-[#C9A84C]"
                    aria-label="Zoom"
                  />
                </div>
                <p className="text-xs text-white/60">
                  Drag the photo to place the food or setup inside the frame; use the slider, mouse wheel or
                  pinch to zoom. Exactly this frame will show on the website. Saved as up to {preset.width}×
                  {preset.height} px, compressed automatically.
                </p>
                {lowRes && (
                  <p className="flex items-start gap-2 text-xs text-amber-300">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    The selected area is only {Math.round(area.width)} px wide, so it may look blurry on big
                    screens. Zoom out or use a larger photo if possible.
                  </p>
                )}
                {error && <p className="text-xs text-red-400">{error}</p>}
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={close}
                    disabled={busy}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirm}
                    disabled={busy || !area}
                    className="px-4 py-2 rounded-xl bg-[#C9A84C] text-[#240808] font-bold flex items-center gap-2 disabled:opacity-60"
                  >
                    {busy && <Loader2 className="w-4 h-4 animate-spin" />}
                    {busy ? "Uploading..." : "Crop & Upload"}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
