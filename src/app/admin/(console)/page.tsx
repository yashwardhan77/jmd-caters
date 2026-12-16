"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getEnquiries, getPackages, getGallery } from "@/lib/actions/admin";
import { Enquiry, CateringPackage, GalleryItem } from "@/types";
import { Inbox, Utensils, Camera, CheckCircle2, Phone, Send, ArrowRight } from "lucide-react";

export default function AdminDashboardPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [enqData, pkgData, galData] = await Promise.all([
          getEnquiries(),
          getPackages(),
          getGallery(),
        ]);
        setEnquiries(enqData);
        setPackages(pkgData);
        setGallery(galData);
      } catch {
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const newLeadsCount = enquiries.filter((e) => e.status === "new").length;
  const confirmedCount = enquiries.filter((e) => e.status === "confirmed").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
            Management Overview
          </span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">
            Event Dashboard
          </h1>
        </div>

        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6B1A1A] hover:bg-[#8E2626] text-[#F5E6B3] text-xs font-bold transition-all border border-[#C9A84C]/40"
        >
          <Inbox className="w-4 h-4 text-[#C9A84C]" />
          <span>View All Inquiries ({enquiries.length})</span>
        </Link>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Inquiries */}
        <div className="p-5 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60 font-medium">Total Inquiries</div>
            <div className="font-royal text-3xl font-bold text-[#F5E6B3] mt-1">
              {enquiries.length}
            </div>
            <div className="text-[11px] text-[#E7C970] mt-0.5">{newLeadsCount} Need Action</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#6B1A1A] flex items-center justify-center text-[#C9A84C]">
            <Inbox className="w-6 h-6" />
          </div>
        </div>

        {/* Confirmed Bookings */}
        <div className="p-5 rounded-2xl bg-[#240808] border border-emerald-500/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60 font-medium">Confirmed Events</div>
            <div className="font-royal text-3xl font-bold text-emerald-400 mt-1">
              {confirmedCount}
            </div>
            <div className="text-[11px] text-emerald-300 mt-0.5">Active Bookings</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-950 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Menu Packages */}
        <div className="p-5 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60 font-medium">Active Packages</div>
            <div className="font-royal text-3xl font-bold text-[#F5E6B3] mt-1">
              {packages.filter((p) => p.active).length}
            </div>
            <div className="text-[11px] text-white/50 mt-0.5">Shown on Website</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#6B1A1A] flex items-center justify-center text-[#C9A84C]">
            <Utensils className="w-6 h-6" />
          </div>
        </div>

        {/* Gallery Photos */}
        <div className="p-5 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/60 font-medium">Portfolio Photos</div>
            <div className="font-royal text-3xl font-bold text-[#F5E6B3] mt-1">
              {gallery.filter((g) => g.active !== false).length}
            </div>
            <div className="text-[11px] text-white/50 mt-0.5">Showcase Items</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#6B1A1A] flex items-center justify-center text-[#C9A84C]">
            <Camera className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent Inquiries List */}
      <div className="p-6 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-royal text-lg font-bold text-[#F5E6B3]">
            Recent Event Booking Leads
          </h2>
          <Link
            href="/admin/enquiries"
            className="text-xs text-[#E7C970] hover:text-white flex items-center gap-1 font-semibold"
          >
            <span>Manage All Leads</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="text-xs text-white/50 py-8 text-center">Loading inquiries...</div>
        ) : loadError ? (
          <div className="text-xs text-red-300 py-8 text-center">Could not load data. Please refresh the page.</div>
        ) : enquiries.length === 0 ? (
          <div className="text-xs text-white/50 py-8 text-center">No enquiries yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase tracking-wider text-[#C9A84C] bg-white/5 border-b border-white/10">
                <tr>
                  <th className="p-3">Client Name</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Occasion</th>
                  <th className="p-3">Event Date</th>
                  <th className="p-3">Guests</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Quick Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {enquiries.slice(0, 5).map((enq) => (
                  <tr key={enq.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-3 font-semibold text-white">{enq.name}</td>
                    <td className="p-3 font-mono text-white/80">{enq.phone}</td>
                    <td className="p-3 text-[#F5E6B3]">{enq.eventType}</td>
                    <td className="p-3 text-white/70">{enq.eventDate}</td>
                    <td className="p-3 text-white/70">{enq.guestCount} pax</td>
                    <td className="p-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          enq.status === "new"
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                            : enq.status === "confirmed"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={`tel:${enq.phone}`}
                          className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white"
                          title="Call Client"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello ${enq.name}! Thank you for your inquiry with JMD Caters for your ${enq.eventType} on ${enq.eventDate}. How can we assist you with the menu?`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded bg-emerald-700 hover:bg-emerald-600 text-white"
                          title="WhatsApp Reply"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Action Navigation Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/admin/enquiries"
          className="p-5 rounded-2xl bg-gradient-to-br from-[#2E0909] to-[#1E0505] border border-[#C9A84C]/30 hover:border-[#C9A84C] transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#6B1A1A] flex items-center justify-center text-[#C9A84C]">
              <Inbox className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-[#C9A84C] group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="font-royal text-base font-bold text-[#F5E6B3]">
            Manage Booking Inquiries
          </h3>
          <p className="text-xs text-white/60 mt-1">
            Track lead status, review guest estimates, and respond via WhatsApp.
          </p>
        </Link>

        <Link
          href="/admin/packages"
          className="p-5 rounded-2xl bg-gradient-to-br from-[#2E0909] to-[#1E0505] border border-[#C9A84C]/30 hover:border-[#C9A84C] transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#6B1A1A] flex items-center justify-center text-[#C9A84C]">
              <Utensils className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-[#C9A84C] group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="font-royal text-base font-bold text-[#F5E6B3]">
            Update Menu Packages
          </h3>
          <p className="text-xs text-white/60 mt-1">
            Modify per-plate prices, add seasonal dishes, and update package descriptions.
          </p>
        </Link>

        <Link
          href="/admin/gallery"
          className="p-5 rounded-2xl bg-gradient-to-br from-[#2E0909] to-[#1E0505] border border-[#C9A84C]/30 hover:border-[#C9A84C] transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#6B1A1A] flex items-center justify-center text-[#C9A84C]">
              <Camera className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-[#C9A84C] group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="font-royal text-base font-bold text-[#F5E6B3]">
            Manage Photo Gallery
          </h3>
          <p className="text-xs text-white/60 mt-1">
            Add real event setups, wedding buffets, and live stall photos to the gallery.
          </p>
        </Link>
      </div>
    </div>
  );
}
