"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getLiveCounters, saveLiveCounter, deleteLiveCounter } from "@/lib/supabase/api";
import { uploadImageToSupabase } from "@/lib/supabase/storage";
import { LiveCounter } from "@/types";
import { Flame, Plus, Edit2, Trash2, Save, X, Upload, Check, Sparkles } from "lucide-react";

export default function AdminLiveCountersPage() {
  const [counters, setCounters] = useState<LiveCounter[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCounter, setEditingCounter] = useState<LiveCounter | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [itemsString, setItemsString] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getLiveCounters();
      setCounters(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateNew = () => {
    const newCnt: LiveCounter = {
      id: "cnt-custom-" + Date.now(),
      title: "New Live Food Theatre",
      description: "Chef-operated live food counter for events",
      pricePerPlate: 50,
      items: ["Freshly prepared delicacies", "Chef garnishes", "Custom sauces"],
      image: "/images/live_chaat_counter.jpg",
      popular: true,
      active: true,
    };
    setEditingCounter(newCnt);
    setItemsString(newCnt.items.join("\n"));
    setIsNew(true);
  };

  const handleEdit = (counter: LiveCounter) => {
    setEditingCounter(counter);
    setItemsString(counter.items.join("\n"));
    setIsNew(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingCounter) return;

    setUploading(true);
    try {
      const res = await uploadImageToSupabase(file, "general");
      if (res.url) {
        setEditingCounter({ ...editingCounter, image: res.url });
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCounter) return;

    const items = itemsString
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    await saveLiveCounter({
      ...editingCounter,
      items,
    });

    await loadData();
    setEditingCounter(null);
    setIsNew(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this live counter stall?")) {
      await deleteLiveCounter(id);
      setCounters((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
            Live Stalls & Estimator Add-ons
          </span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">
            Live Food Theatres & Counters ({counters.length})
          </h1>
        </div>

        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#C9A84C]/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Live Stall</span>
        </button>
      </div>

      {/* Grid of Live Counters */}
      {loading ? (
        <div className="text-center py-12 text-white/50 text-xs">Loading live counters...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {counters.map((cnt) => (
            <div
              key={cnt.id}
              className="p-5 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="relative h-44 w-full rounded-xl overflow-hidden bg-stone-900">
                  <Image src={cnt.image} alt={cnt.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3 flex justify-between items-end">
                    <span className="font-royal text-lg font-bold text-[#F5E6B3]">
                      {cnt.title}
                    </span>
                    <span className="text-xs bg-[#C9A84C] text-[#240808] font-bold px-2.5 py-0.5 rounded shadow">
                      +₹{cnt.pricePerPlate || 50} / plate
                    </span>
                  </div>
                </div>

                <p className="text-xs text-white/80">{cnt.description}</p>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C]">
                    Items Included:
                  </span>
                  <ul className="text-xs text-white/70 space-y-1">
                    {cnt.items.slice(0, 4).map((it, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-[#E7C970] shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <button
                  onClick={() => handleEdit(cnt)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>Edit Stall & Rates</span>
                </button>

                <button
                  onClick={() => handleDelete(cnt.id)}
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
      {editingCounter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#240808] border-2 border-[#C9A84C] text-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            <div className="p-6 border-b border-[#C9A84C]/40 flex items-center justify-between sticky top-0 bg-[#240808] z-10">
              <h2 className="font-royal text-xl font-bold text-[#F5E6B3]">
                {isNew ? "Create Live Stall Counter" : `Edit: ${editingCounter.title}`}
              </h2>
              <button
                onClick={() => setEditingCounter(null)}
                className="p-1 rounded-full text-white/60 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 flex-1 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                    Stall Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingCounter.title}
                    onChange={(e) =>
                      setEditingCounter({ ...editingCounter, title: e.target.value })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                    Add-on Rate (₹ per plate) *
                  </label>
                  <input
                    type="number"
                    required
                    value={editingCounter.pricePerPlate || 50}
                    onChange={(e) =>
                      setEditingCounter({
                        ...editingCounter,
                        pricePerPlate: Number(e.target.value),
                      })
                    }
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={editingCounter.description}
                  onChange={(e) =>
                    setEditingCounter({ ...editingCounter, description: e.target.value })
                  }
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              {/* Items in stall (one per line) */}
              <div>
                <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                  Items / Dishes List (One per line)
                </label>
                <textarea
                  rows={4}
                  value={itemsString}
                  onChange={(e) => setItemsString(e.target.value)}
                  placeholder="Pani Puri 5 flavors&#10;Dahi Bhalla Papdi&#10;Aloo Tikki Sizzler"
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none font-mono"
                />
              </div>

              {/* Image Upload to Supabase Bucket */}
              <div>
                <label className="block font-bold uppercase text-[#C9A84C] mb-1">
                  Stall Photo / Supabase Storage Bucket
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingCounter.image}
                    onChange={(e) =>
                      setEditingCounter({ ...editingCounter, image: e.target.value })
                    }
                    className="flex-1 bg-[#140303] border border-white/20 rounded-xl p-2 text-white text-xs font-mono"
                  />
                  <label className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer flex items-center gap-1 shrink-0 font-semibold">
                    <Upload className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span>{uploading ? "Uploading..." : "Upload File"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/30 border border-white/10 flex items-center justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setEditingCounter(null)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold text-xs uppercase tracking-wider shadow"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Stall</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
