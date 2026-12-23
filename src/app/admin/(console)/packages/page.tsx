"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getPackages, savePackage, deletePackage, discardUpload } from "@/lib/actions/admin";
import ImageUploadButton from "@/components/admin/ImageUploadButton";
import { CateringPackage, MenuCourse } from "@/types";
import { Plus, Edit2, Trash2, X, Save } from "lucide-react";

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPkg, setEditingPkg] = useState<CateringPackage | null>(null);
  const [isNew, setIsNew] = useState(false);
  /** Photo the item had when the editor opened (already saved). */
  const [savedImage, setSavedImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [featuresString, setFeaturesString] = useState("");

  // `loading` starts true; reloads after a save keep the current list on screen.
  const loadData = async () => {
    try {
      const data = await getPackages();
      setPackages(data);
    } catch {
      alert("Could not load packages. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPackages()
      .then(setPackages)
      .catch(() => alert("Could not load data. Please refresh the page."))
      .finally(() => setLoading(false));
  }, []);

  const handleCreateNew = () => {
    const newPkg: CateringPackage = {
      id: "", // new: the database assigns the id
      name: "New menu",
      tagline: "Who this menu is for, in one line",
      pricePerPlate: 550,
      minGuests: 100,
      category: "wedding",
      image: "",
      courses: [
        {
          category: "Welcome drink & starters",
          items: ["Mint lemonade", "Hara bhara kebab", "Paneer tikka"],
        },
        {
          category: "Main course",
          items: ["Paneer butter masala", "Dal makhani", "Jeera rice", "Butter naan, tandoori roti"],
        },
        {
          category: "Sweets",
          items: ["Gulab jamun", "Kesar kheer"],
        },
      ],
      features: [
        "Buffet setup and serving staff",
        "RO water",
      ],
      active: true,
    };
    setEditingPkg(newPkg);
    setFeaturesString(newPkg.features.join("\n"));
    setSavedImage("");
    setIsNew(true);
  };

  const handleEdit = (pkg: CateringPackage) => {
    setEditingPkg(pkg);
    setFeaturesString(pkg.features.join("\n"));
    setSavedImage(pkg.image);
    setIsNew(false);
  };

  // Course management inside package editor
  const handleAddCourse = () => {
    if (!editingPkg) return;
    const newCourse: MenuCourse = {
      category: "New Course Category",
      items: ["Dish item 1", "Dish item 2"],
    };
    setEditingPkg({
      ...editingPkg,
      courses: [...editingPkg.courses, newCourse],
    });
  };

  const handleUpdateCourseCategory = (index: number, newCat: string) => {
    if (!editingPkg) return;
    const updated = editingPkg.courses.map((c, i) => (i === index ? { ...c, category: newCat } : c));
    setEditingPkg({ ...editingPkg, courses: updated });
  };

  const handleUpdateCourseItems = (index: number, itemsStr: string) => {
    if (!editingPkg) return;
    const items = itemsStr.split(",").map((s) => s.trim()).filter(Boolean);
    const updated = editingPkg.courses.map((c, i) => (i === index ? { ...c, items } : c));
    setEditingPkg({ ...editingPkg, courses: updated });
  };

  const handleDeleteCourse = (index: number) => {
    if (!editingPkg) return;
    const updated = editingPkg.courses.filter((_, idx) => idx !== index);
    setEditingPkg({ ...editingPkg, courses: updated });
  };

  /** Closes the editor without saving; a photo uploaded in it is deleted again. */
  const closeEditor = () => {
    if (editingPkg?.image && editingPkg.image !== savedImage) void discardUpload(editingPkg.image);
    setEditingPkg(null);
  };

  const handleSave = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingPkg) return;

    const features = featuresString
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    setSaving(true);
    const result = await savePackage({
      ...editingPkg,
      features,
    });
    setSaving(false);
    if (!result.ok) {
      alert(result.error);
      return;
    }
    await loadData();
    setEditingPkg(null);
    setIsNew(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this package?")) {
      const result = await deletePackage(id);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      setPackages((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
            Menu Catalog
          </span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">
            Catering Packages ({packages.length})
          </h1>
        </div>

        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#C9A84C]/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Package</span>
        </button>
      </div>

      {/* Grid of Packages */}
      {loading ? (
        <div className="text-center py-12 text-white/50 text-xs">Loading packages...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="p-5 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-stone-900">
                  {pkg.image ? (
                    <Image src={pkg.image} alt={pkg.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-white/30 text-[11px] uppercase tracking-wider">No photo (optional)</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3 flex justify-between items-end">
                    <span className="font-royal text-lg font-bold text-[#F5E6B3]">
                      ₹{pkg.pricePerPlate} / plate
                    </span>
                    <span className="text-[10px] bg-black/60 px-2 py-0.5 rounded text-white/80">
                      Min {pkg.minGuests} pax
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-royal text-lg font-bold text-white">
                    {pkg.name}
                    {!pkg.active && (
                      <span className="ml-2 align-middle px-2 py-0.5 rounded bg-gray-600/40 text-[10px] font-sans text-gray-300 uppercase">
                        Hidden
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-white/70 mt-0.5 line-clamp-2">{pkg.tagline}</p>
                </div>

                <div className="space-y-1 text-xs text-white/70">
                  <span className="font-bold text-[#E7C970] text-[11px] block">
                    {pkg.courses.length} Menu Categories:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {pkg.courses.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-black/30 text-[10px] text-stone-300">
                        {c.category} ({c.items.length})
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <button
                  onClick={() => handleEdit(pkg)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>Edit Full Menu</span>
                </button>

                <button
                  onClick={() => handleDelete(pkg.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/50 hover:bg-red-900 text-red-300 text-xs font-semibold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Add Modal */}
      {editingPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#240808] border-2 border-[#C9A84C] text-white rounded-2xl max-w-3xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl flex flex-col">
            <div className="p-6 border-b border-[#C9A84C]/40 flex items-center justify-between sticky top-0 bg-[#240808] z-10">
              <h2 className="font-royal text-xl font-bold text-[#F5E6B3]">
                {isNew ? "Create New Catering Package" : `Edit: ${editingPkg.name}`}
              </h2>
              <button
                onClick={closeEditor}
                className="p-1 rounded-full text-white/60 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 flex-1 text-xs">
              {/* Basic Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                    Package Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingPkg.name}
                    onChange={(e) => setEditingPkg({ ...editingPkg, name: e.target.value })}
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                    Category
                  </label>
                  <select
                    value={editingPkg.category}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, category: e.target.value as CateringPackage["category"] })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  >
                    <option value="wedding">Wedding</option>
                    <option value="reception">Reception / Sangeet</option>
                    <option value="traditional">Traditional Rajwada</option>
                    <option value="birthday">Birthday & Anniversary</option>
                    <option value="corporate">Corporate</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                    Price Per Plate (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={editingPkg.pricePerPlate}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, pricePerPlate: Number(e.target.value) })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                    Minimum Guests *
                  </label>
                  <input
                    type="number"
                    required
                    value={editingPkg.minGuests}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, minGuests: Number(e.target.value) })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                  Tagline / Subtitle
                </label>
                <input
                  type="text"
                  value={editingPkg.tagline}
                  onChange={(e) => setEditingPkg({ ...editingPkg, tagline: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              {/* Image Upload to Bucket */}
              <div>
                <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                  Package Photo (optional, use a real photo)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingPkg.image}
                    onChange={(e) => setEditingPkg({ ...editingPkg, image: e.target.value })}
                    className="flex-1 bg-[#140303] border border-white/20 rounded-xl p-2 text-white font-mono"
                  />
                  <ImageUploadButton
                    folder="packages"
                    label="Upload File"
                    onUploaded={(url) => {
                      // A photo uploaded earlier in this editor is replaced before it was saved.
                      if (editingPkg?.image && editingPkg.image !== savedImage && editingPkg.image !== url) void discardUpload(editingPkg.image);
                      setEditingPkg((prev) => (prev ? { ...prev, image: url } : prev));
                    }}
                  />
                </div>
              </div>

              {/* Dynamic Menu Courses Builder */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold uppercase text-[#E7C970] tracking-wider">
                    Menu Courses & Dishes Breakdown:
                  </span>
                  <button
                    type="button"
                    onClick={handleAddCourse}
                    className="px-2.5 py-1 rounded-lg bg-[#C9A84C] text-[#240808] text-[11px] font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Course</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {editingPkg.courses.map((course, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-3.5 rounded-xl bg-[#180404] border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={course.category}
                          onChange={(e) => handleUpdateCourseCategory(cIdx, e.target.value)}
                          placeholder="Category (e.g. Appetizers, Main Course)"
                          className="flex-1 bg-[#240808] border border-white/20 rounded-lg p-1.5 text-white font-bold text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteCourse(cIdx)}
                          className="p-1.5 rounded bg-red-950 text-red-400 hover:text-red-200"
                          title="Remove Course"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div>
                        <label className="block text-[10px] text-white/50 mb-0.5">
                          Dishes in this course (comma-separated):
                        </label>
                        <input
                          type="text"
                          value={course.items.join(", ")}
                          onChange={(e) => handleUpdateCourseItems(cIdx, e.target.value)}
                          placeholder="Paneer Butter Masala, Dal Makhani, Jeera Rice"
                          className="w-full bg-[#240808] border border-white/20 rounded-lg p-1.5 text-white text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features (One per line) */}
              <div>
                <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                  Package Service Inclusions (One per line)
                </label>
                <textarea
                  rows={3}
                  value={featuresString}
                  onChange={(e) => setFeaturesString(e.target.value)}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPkg.active !== false}
                    onChange={(e) => setEditingPkg({ ...editingPkg, active: e.target.checked })}
                    className="rounded accent-[#C9A84C]"
                  />
                  <span>Show on website</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingPkg.isPopular)}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, isPopular: e.target.checked })
                    }
                    className="rounded accent-[#C9A84C]"
                  />
                  <span>Mark as &ldquo;Most booked&rdquo;</span>
                </label>
              </div>

              <div className="p-4 rounded-xl bg-black/30 border border-white/10 flex items-center justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold uppercase tracking-wider shadow disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Saving..." : "Save Full Package"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
