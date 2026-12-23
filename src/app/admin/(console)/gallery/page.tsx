"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getGallery, saveGalleryItem, deleteGalleryItem, discardUpload } from "@/lib/actions/admin";
import ImageUploadButton from "@/components/admin/ImageUploadButton";
import { GalleryItem } from "@/types";
import { Plus, Trash2, X } from "lucide-react";

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newItem, setNewItem] = useState<Partial<GalleryItem>>({
    title: "",
    category: "wedding",
    imageUrl: "",
    description: "",
    featured: true,
  });

  // `loading` starts true; reloads after a save keep the current list on screen.
  const loadData = async () => {
    try {
      const data = await getGallery();
      setGallery(data);
    } catch {
      alert("Could not load the gallery. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getGallery()
      .then(setGallery)
      .catch(() => alert("Could not load data. Please refresh the page."))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newItem.title || !newItem.imageUrl) return;

    const itemToSave: GalleryItem = {
      id: "", // new: the database assigns the id
      title: newItem.title,
      category: newItem.category || "wedding",
      imageUrl: newItem.imageUrl,
      description: newItem.description || "",
      featured: newItem.featured || false,
    };

    setSaving(true);
    const result = await saveGalleryItem(itemToSave);
    setSaving(false);
    if (!result.ok) {
      alert(result.error);
      return;
    }
    await loadData();
    setModalOpen(false);
    setNewItem({
      title: "",
      category: "wedding",
      imageUrl: "",
      description: "",
      featured: true,
    });
  };

  const emptyItem: Partial<GalleryItem> = {
    title: "",
    category: "wedding",
    imageUrl: "",
    description: "",
    featured: true,
  };

  /** Closes the form without saving; a photo uploaded in it is deleted again. */
  const closeModal = () => {
    if (newItem.imageUrl) void discardUpload(newItem.imageUrl);
    setNewItem(emptyItem);
    setModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this photo from gallery?")) {
      const result = await deleteGalleryItem(id);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      setGallery((prev) => prev.filter((g) => g.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
            Photo Portfolio Management
          </span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">
            Event Gallery ({gallery.length})
          </h1>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#C9A84C]/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Upload / Add Photo</span>
        </button>
      </div>

      {/* Grid of Gallery Photos */}
      {loading ? (
        <div className="text-center py-12 text-white/50 text-xs">Loading gallery photos...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 flex flex-col justify-between space-y-3"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-stone-900">
                <Image src={item.imageUrl} alt={item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] uppercase font-bold text-[#E7C970]">
                  {item.category}
                </span>
                <div className="absolute bottom-2 left-3 right-3">
                  <div className="font-royal text-sm font-bold text-white drop-shadow">
                    {item.title}
                  </div>
                </div>
              </div>

              {item.description && (
                <p className="text-xs text-white/70 line-clamp-2">{item.description}</p>
              )}

              <div className="pt-2 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-900 text-red-300 text-xs font-semibold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Photo</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Photo Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#240808] border-2 border-[#C9A84C] text-white rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-royal text-lg font-bold text-[#F5E6B3]">Upload Photo to Gallery</h2>
              <button
                onClick={closeModal}
                className="p-1 rounded-full text-white/60 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Photo Title / Event Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sharma family wedding, Jhalawar"
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Category *
                </label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value as GalleryItem["category"] })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                >
                  <option value="wedding">Weddings</option>
                  <option value="buffet">Buffet</option>
                  <option value="live-counters">Live counters</option>
                  <option value="desserts">Sweets</option>
                  <option value="outdoor">Outdoor</option>
                  <option value="corporate">Corporate</option>
                </select>
              </div>

              {/* Upload to Supabase Storage Bucket */}
              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Photo Image / Supabase Bucket Upload *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Upload a photo, or /images/file-name.jpg"
                    value={newItem.imageUrl}
                    onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                    className="flex-1 bg-[#140303] border border-white/20 rounded-xl p-2 text-white font-mono"
                  />
                  <ImageUploadButton
                    folder="gallery"
                    label="Upload"
                    onUploaded={(url) => {
                      // A photo uploaded earlier in this form is replaced before it was saved.
                      if (newItem.imageUrl && newItem.imageUrl !== url) void discardUpload(newItem.imageUrl);
                      setNewItem((prev) => ({ ...prev, imageUrl: url }));
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Caption / Description
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Dal baati counter for 600 guests at a wedding in Jhalrapatan."
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#C9A84C] text-[#240808] font-bold uppercase tracking-wider disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Photo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
