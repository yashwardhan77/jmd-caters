"use client";

import { useEffect, useState } from "react";
import { getTestimonials, saveTestimonial } from "@/lib/supabase/api";
import { Testimonial } from "@/types";
import { Star, Plus, Trash2, X, Quote, MapPin } from "lucide-react";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [newTest, setNewTest] = useState<Partial<Testimonial>>({
    name: "",
    location: "Jhalawar, Rajasthan",
    eventType: "Grand Wedding",
    guestCount: 500,
    rating: 5,
    review: "",
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getTestimonials();
      setTestimonials(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTest.name || !newTest.review) return;

    const item: Testimonial = {
      id: "test-" + Date.now(),
      name: newTest.name,
      location: newTest.location || "Jhalawar",
      eventType: newTest.eventType || "Event",
      guestCount: newTest.guestCount,
      rating: newTest.rating || 5,
      review: newTest.review,
      date: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };

    await saveTestimonial(item);
    await loadData();
    setModalOpen(false);
    setNewTest({
      name: "",
      location: "Jhalawar, Rajasthan",
      eventType: "Grand Wedding",
      guestCount: 500,
      rating: 5,
      review: "",
    });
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
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#C9A84C]/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Grid of Reviews */}
      {loading ? (
        <div className="text-center py-12 text-white/50 text-xs">Loading testimonials...</div>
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
                  <Quote className="w-5 h-5 text-[#C9A84C]/40" />
                </div>

                <p className="text-xs text-white/80 italic leading-relaxed">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="font-royal text-sm font-bold text-[#F5E6B3]">{t.name}</div>
                <div className="text-[11px] text-[#E7C970]">{t.eventType}</div>
                <div className="flex items-center gap-1 text-[10px] text-white/50 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#C9A84C]" />
                  <span>{t.location} • {t.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#240808] border-2 border-[#C9A84C] text-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-royal text-lg font-bold text-[#F5E6B3]">Add Client Testimonial</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-full text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Narendra Singh"
                    value={newTest.name}
                    onChange={(e) => setNewTest({ ...newTest, name: e.target.value })}
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Kota, Rajasthan"
                    value={newTest.location}
                    onChange={(e) => setNewTest({ ...newTest, location: e.target.value })}
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                    Event Type
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Wedding Reception (800 Guests)"
                    value={newTest.eventType}
                    onChange={(e) => setNewTest({ ...newTest, eventType: e.target.value })}
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                    Rating (1 to 5)
                  </label>
                  <select
                    value={newTest.rating}
                    onChange={(e) => setNewTest({ ...newTest, rating: Number(e.target.value) })}
                    className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                  >
                    <option value={5}>5 Stars (Exceptional)</option>
                    <option value={4}>4 Stars (Very Good)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Client Review / Feedback *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Food was extraordinarily delicious and staff service was top notch..."
                  value={newTest.review}
                  onChange={(e) => setNewTest({ ...newTest, review: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#C9A84C] text-[#240808] font-bold uppercase tracking-wider"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
