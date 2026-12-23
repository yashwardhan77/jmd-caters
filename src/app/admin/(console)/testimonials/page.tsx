"use client";

import { useEffect, useState } from "react";
import { getTestimonials, saveTestimonial, deleteTestimonial } from "@/lib/actions/admin";
import { Testimonial } from "@/types";
import { Star, Plus, Trash2, X, Quote, MapPin, Edit2 } from "lucide-react";

const inputClass =
  "w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none";

function blankTestimonial(): Testimonial {
  return {
    id: "", // new: the database assigns the id
    name: "",
    location: "Jhalawar, Rajasthan",
    eventType: "",
    guestCount: undefined,
    rating: 5,
    review: "",
    date: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    active: true,
  };
}

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [saving, setSaving] = useState(false);

  // `loading` starts true; reloads after a save keep the current list on screen.
  const loadData = async () => {
    try {
      setTestimonials(await getTestimonials());
    } catch {
      alert("Could not load testimonials. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTestimonials()
      .then(setTestimonials)
      .catch(() => alert("Could not load data. Please refresh the page."))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const result = await saveTestimonial(editing);
    setSaving(false);
    if (!result.ok) {
      alert(result.error);
      return;
    }
    setEditing(null);
    await loadData();
  };

  const handleDelete = async (t: Testimonial) => {
    if (!confirm(`Delete the review by ${t.name}?`)) return;
    const result = await deleteTestimonial(t.id);
    if (!result.ok) {
      alert(result.error);
      return;
    }
    setTestimonials((prev) => prev.filter((x) => x.id !== t.id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
            Review Management
          </span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">
            Customer Testimonials ({testimonials.length})
          </h1>
        </div>

        <button
          onClick={() => setEditing(blankTestimonial())}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#C9A84C]/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Grid of Reviews */}
      {loading ? (
        <div className="text-center py-12 text-white/50 text-xs">Loading testimonials...</div>
      ) : testimonials.length === 0 ? (
        <div className="text-center py-12 text-white/50 text-xs">No testimonials yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-yellow-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400" />
                    ))}
                  </div>
                  {t.active === false ? (
                    <span className="px-2 py-0.5 rounded bg-gray-600/40 text-[10px] text-gray-300 uppercase">
                      Hidden
                    </span>
                  ) : (
                    <Quote className="w-5 h-5 text-[#C9A84C]/40" />
                  )}
                </div>

                <p className="text-xs text-white/80 italic leading-relaxed">&ldquo;{t.review}&rdquo;</p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="font-royal text-sm font-bold text-[#F5E6B3]">{t.name}</div>
                <div className="text-[11px] text-[#E7C970]">{t.eventType}</div>
                <div className="flex items-center gap-1 text-[10px] text-white/50 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#C9A84C]" />
                  <span>
                    {t.location}
                    {t.date && ` • ${t.date}`}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <button
                  onClick={() => setEditing(t)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(t)}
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

      {/* Add / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#240808] border-2 border-[#C9A84C] text-white rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-royal text-lg font-bold text-[#F5E6B3]">
                {editing.id ? "Edit Testimonial" : "Add Client Testimonial"}
              </h2>
              <button onClick={() => setEditing(null)} className="p-1 rounded-full text-white/60 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Narendra Singh"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">City / Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Kota, Rajasthan"
                    value={editing.location}
                    onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">Event Type</label>
                  <input
                    type="text"
                    placeholder="e.g. Wedding Reception (800 Guests)"
                    value={editing.eventType}
                    onChange={(e) => setEditing({ ...editing, eventType: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">Guests (optional)</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 800"
                    value={editing.guestCount ?? ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        guestCount: e.target.value === "" ? undefined : Number(e.target.value),
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">Rating</label>
                  <select
                    value={editing.rating}
                    onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
                    className={inputClass}
                  >
                    <option value={5}>5 Stars (Exceptional)</option>
                    <option value={4}>4 Stars (Very Good)</option>
                    <option value={3}>3 Stars (Good)</option>
                    <option value={2}>2 Stars (Fair)</option>
                    <option value={1}>1 Star (Poor)</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">Event Month</label>
                  <input
                    type="text"
                    placeholder="e.g. January 2026"
                    value={editing.date}
                    onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">Client Review / Feedback *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="e.g. Food was extraordinarily delicious and staff service was top notch..."
                  value={editing.review}
                  onChange={(e) => setEditing({ ...editing, review: e.target.value })}
                  className={inputClass}
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.active !== false}
                  onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
                  className="rounded accent-[#C9A84C]"
                />
                <span>Show on website</span>
              </label>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl bg-white/10 text-white">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#C9A84C] text-[#240808] font-bold uppercase tracking-wider disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
