"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getPackages, savePackage, deletePackage } from "@/lib/supabase/api";
import { CateringPackage } from "@/types";
import { Utensils, Plus, Edit2, Trash2, Check, X, Save, Eye, DollarSign, Users } from "lucide-react";

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPkg, setEditingPkg] = useState<CateringPackage | null>(null);
  const [isNew, setIsNew] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getPackages();
      setPackages(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateNew = () => {
    const newPkg: CateringPackage = {
      id: "pkg-custom-" + Date.now(),
      name: "New Catering Package",
      tagline: "Custom curated menu for events",
      pricePerPlate: 500,
      minGuests: 100,
      category: "wedding",
      image: "/images/hero_wedding_catering.jpg",
      courses: [
        {
          category: "Welcome Drinks & Starters",
          items: ["Fresh Mint Lemonade", "Hara Bhara Kebab", "Crispy Corn"],
        },
        {
          category: "Main Course Royale",
          items: ["Paneer Butter Masala", "Dal Makhani", "Jeera Rice", "Assorted Breads"],
        },
        {
          category: "Desserts",
          items: ["Gulab Jamun", "Ice Cream"],
        },
      ],
      features: [
        "Full Buffet Table Setup",
        "Uniformed Service Staff",
        "Mineral RO Water Setup",
      ],
      active: true,
    };
    setEditingPkg(newPkg);
    setIsNew(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;

    await savePackage(editingPkg);
    await loadData();
    setEditingPkg(null);
    setIsNew(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this package?")) {
      await deletePackage(id);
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
                <div className="relative h-40 w-full rounded-xl overflow-hidden bg-stone-900">
                  <Image src={pkg.image} alt={pkg.name} fill className="object-cover" />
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
                  <h3 className="font-royal text-lg font-bold text-white">{pkg.name}</h3>
                  <p className="text-xs text-white/70 mt-0.5 line-clamp-2">{pkg.tagline}</p>
                </div>

                <div className="text-xs text-[#E7C970] font-semibold">
                  {pkg.courses.length} Course Categories ({pkg.courses.reduce((acc, c) => acc + c.items.length, 0)} Items)
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <button
                  onClick={() => {
                    setEditingPkg(pkg);
                    setIsNew(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>Edit</span>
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
          <div className="bg-[#240808] border-2 border-[#C9A84C] text-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            <div className="p-6 border-b border-[#C9A84C]/40 flex items-center justify-between sticky top-0 bg-[#240808] z-10">
              <h2 className="font-royal text-xl font-bold text-[#F5E6B3]">
                {isNew ? "Create New Catering Package" : `Edit: ${editingPkg.name}`}
              </h2>
              <button
                onClick={() => setEditingPkg(null)}
                className="p-1 rounded-full text-white/60 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#C9A84C] mb-1">
                    Package Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingPkg.name}
                    onChange={(e) => setEditingPkg({ ...editingPkg, name: e.target.value })}
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#C9A84C] mb-1">
                    Price Per Plate (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={editingPkg.pricePerPlate}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, pricePerPlate: Number(e.target.value) })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#C9A84C] mb-1">
                    Min Guests *
                  </label>
                  <input
                    type="number"
                    required
                    value={editingPkg.minGuests}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, minGuests: Number(e.target.value) })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#C9A84C] mb-1">
                    Category
                  </label>
                  <select
                    value={editingPkg.category}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, category: e.target.value as any })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
                  >
                    <option value="wedding">Wedding</option>
                    <option value="reception">Reception / Sangeet</option>
                    <option value="traditional">Traditional Rajwada</option>
                    <option value="birthday">Birthday & Anniversary</option>
                    <option value="corporate">Corporate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#C9A84C] mb-1">
                  Tagline / Subtitle
                </label>
                <input
                  type="text"
                  value={editingPkg.tagline}
                  onChange={(e) => setEditingPkg({ ...editingPkg, tagline: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#C9A84C] mb-1">
                  Image Path / URL
                </label>
                <input
                  type="text"
                  value={editingPkg.image}
                  onChange={(e) => setEditingPkg({ ...editingPkg, image: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingPkg.isPopular)}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, isPopular: e.target.checked })
                    }
                    className="rounded border-gray-400 accent-[#C9A84C]"
                  />
                  <span>Mark as Most Popular</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingPkg.isRoyal)}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, isRoyal: e.target.checked })
                    }
                    className="rounded border-gray-400 accent-[#C9A84C]"
                  />
                  <span>Mark as Royal Specialty</span>
                </label>
              </div>

              <div className="p-4 rounded-xl bg-black/30 border border-white/10 flex items-center justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setEditingPkg(null)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold text-xs uppercase tracking-wider shadow"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Package</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
