"use client";

import { useEffect, useState } from "react";
import { getEnquiries, updateEnquiryStatus, updateEnquiryNotes, deleteEnquiry } from "@/lib/actions/admin";
import { useAdmin } from "@/components/admin/AdminShell";
import { Enquiry } from "@/types";
import { Search, Phone, Send, Trash2, Calendar, Users, MapPin } from "lucide-react";

export default function AdminEnquiriesPage() {
  const admin = useAdmin();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    getEnquiries()
      .then(setEnquiries)
      .catch(() => alert("Could not load data. Please refresh the page."))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: string, newStatus: Enquiry["status"]) => {
    const result = await updateEnquiryStatus(id, newStatus);
    if (!result.ok) {
      alert(result.error);
      return;
    }
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
    );
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this enquiry?")) {
      const result = await deleteEnquiry(id);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
    }
  };

  const filtered = enquiries.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.phone.includes(search) ||
      e.eventType.toLowerCase().includes(search.toLowerCase()) ||
      e.venueCity.toLowerCase().includes(search.toLowerCase()) ||
      (e.adminNotes ?? "").toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "all" || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
            Client Management
          </span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">
            Booking Enquiries ({enquiries.length})
          </h1>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#240808] p-4 rounded-2xl border border-[#C9A84C]/30">
        {/* Search */}
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by client name, phone, event type, city, notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#160303] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#C9A84C] focus:outline-none"
          />
        </div>

        {/* Status Filter */}
        <div className="sm:col-span-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-[#160303] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="new">New Inquiries</option>
            <option value="contacted">Contacted</option>
            <option value="confirmed">Confirmed Bookings</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Inquiries Cards / Table */}
      {loading ? (
        <div className="text-center py-12 text-white/50 text-xs">Loading enquiries...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-white/50 text-xs bg-[#240808] rounded-2xl border border-white/10">
          No enquiries matching your filters.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((enq) => (
            <div
              key={enq.id}
              className="p-5 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 hover:border-[#C9A84C]/60 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              {/* Client Info */}
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-royal text-lg font-bold text-white">
                    {enq.name}
                  </h3>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      enq.status === "new"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : enq.status === "confirmed"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : enq.status === "contacted"
                        ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                        : "bg-gray-500/20 text-gray-300 border border-gray-500/40"
                    }`}
                  >
                    {enq.status}
                  </span>
                  <span className="text-[11px] text-white/40 font-mono">
                    {new Date(enq.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-white/70">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span>Event Date: <strong>{enq.eventDate}</strong></span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span>Guests: <strong>{enq.guestCount} pax</strong></span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span>Venue/City: <strong>{enq.venueCity}</strong></span>
                  </div>
                </div>

                <div className="text-xs text-[#F5E6B3] font-medium">
                  🎊 {enq.eventType} {enq.packagePreference && `• ${enq.packagePreference}`}
                </div>

                {enq.message && (
                  <p className="text-xs text-white/70 italic bg-black/20 p-2.5 rounded-lg border border-white/5 max-w-2xl">
                    &ldquo;{enq.message}&rdquo;
                  </p>
                )}

                <EnquiryNotes
                  enquiryId={enq.id}
                  initialNotes={enq.adminNotes ?? ""}
                  onSaved={(notes) =>
                    setEnquiries((prev) => prev.map((e) => (e.id === enq.id ? { ...e, adminNotes: notes } : e)))
                  }
                />
              </div>

              {/* Status Selector & Contact Actions */}
              <div className="flex flex-wrap items-center gap-3 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-white/10">
                {/* Status Dropdown */}
                <select
                  value={enq.status}
                  onChange={(e) => handleStatusChange(enq.id, e.target.value as Enquiry["status"])}
                  className="bg-[#160303] border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:border-[#C9A84C] focus:outline-none"
                >
                  <option value="new">Mark: New</option>
                  <option value="contacted">Mark: Contacted</option>
                  <option value="confirmed">Mark: Confirmed</option>
                  <option value="completed">Mark: Completed</option>
                  <option value="cancelled">Mark: Cancelled</option>
                </select>

                {/* Call */}
                <a
                  href={`tel:${enq.phone}`}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  title="Call Customer"
                >
                  <Phone className="w-4 h-4 text-[#C9A84C]" />
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Namaste ${enq.name}! Thank you for choosing JMD Caters for your ${enq.eventType} on ${enq.eventDate}. ${admin.fullName} here to assist you with the menu options!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(enq.id)}
                  className="p-2.5 rounded-xl bg-red-950/40 hover:bg-red-900 text-red-300 transition-colors"
                  title="Delete Enquiry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Private follow-up notes on one enquiry. A Save button appears once the text changes. */
function EnquiryNotes({
  enquiryId,
  initialNotes,
  onSaved,
}: {
  enquiryId: string;
  initialNotes: string;
  onSaved: (notes: string) => void;
}) {
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);
  const changed = notes.trim() !== initialNotes.trim();

  const save = async () => {
    setSaving(true);
    const result = await updateEnquiryNotes(enquiryId, notes);
    setSaving(false);
    if (!result.ok) {
      alert(result.error);
      return;
    }
    onSaved(notes.trim());
  };

  return (
    <div className="max-w-2xl space-y-1.5">
      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C9A84C]">
        Team Notes (only admins see these)
      </label>
      <textarea
        rows={2}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="e.g. Called on 15 Dec, tasting fixed for 20 Dec. Wants extra Jalebi counter."
        className="w-full bg-[#160303] border border-white/10 rounded-lg p-2 text-xs text-white placeholder:text-white/30 focus:border-[#C9A84C] focus:outline-none"
      />
      {changed && (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setNotes(initialNotes)}
            className="px-3 py-1 rounded-lg bg-white/10 text-white text-[11px]"
          >
            Undo
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={save}
            className="px-3 py-1 rounded-lg bg-[#C9A84C] text-[#240808] text-[11px] font-bold disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Notes"}
          </button>
        </div>
      )}
    </div>
  );
}
