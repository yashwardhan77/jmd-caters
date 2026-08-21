"use client";

import { useEffect, useState } from "react";
import { getSettings, saveSettings, DEFAULT_SETTINGS } from "@/lib/supabase/api";
import { BusinessSettings } from "@/types";
import { Settings, Save, Phone, MapPin, Mail, Lock, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<BusinessSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getSettings();
        setSettings(data);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updateContact = (index: number, field: string, value: string) => {
    const updated = [...settings.contacts];
    updated[index] = { ...updated[index], [field]: value };
    if (field === "phone") {
      updated[index].phoneRaw = value.replace(/[^0-9]/g, "");
      updated[index].whatsapp = updated[index].phoneRaw.startsWith("91")
        ? updated[index].phoneRaw
        : "91" + updated[index].phoneRaw;
    }
    setSettings({ ...settings, contacts: updated });
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
            Configuration Console
          </span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">
            Business Profile & Contact Settings
          </h1>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-300 text-xs font-bold animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12 text-white/50 text-xs">Loading settings...</div>
      ) : (
        <form onSubmit={handleSave} className="space-y-8">
          {/* General Business Info */}
          <div className="p-6 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 space-y-4">
            <h2 className="font-royal text-lg font-bold text-[#F5E6B3] flex items-center gap-2 border-b border-white/10 pb-3">
              <Sparkles className="w-4 h-4 text-[#C9A84C]" />
              <span>General Business Information</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  required
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Tagline / Motto
                </label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Primary WhatsApp Number (e.g. 918529717845)
                </label>
                <input
                  type="text"
                  value={settings.primaryWhatsapp}
                  onChange={(e) => setSettings({ ...settings, primaryWhatsapp: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
              <div className="sm:col-span-2">
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                  City & State
                </label>
                <input
                  type="text"
                  value={`${settings.city}, ${settings.state}`}
                  onChange={(e) => {
                    const parts = e.target.value.split(",");
                    setSettings({
                      ...settings,
                      city: parts[0]?.trim() || "Jhalawar",
                      state: parts[1]?.trim() || "Rajasthan",
                    });
                  }}
                  className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Owners / Directors Contact Lines */}
          <div className="p-6 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 space-y-4">
            <h2 className="font-royal text-lg font-bold text-[#F5E6B3] flex items-center gap-2 border-b border-white/10 pb-3">
              <Phone className="w-4 h-4 text-[#C9A84C]" />
              <span>Event Directors & Managers Phone Numbers</span>
            </h2>

            <div className="space-y-4">
              {settings.contacts.map((contact, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#180404] border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"
                >
                  <div>
                    <label className="block text-[#E7C970] font-bold mb-1">
                      Director / Owner Name
                    </label>
                    <input
                      type="text"
                      value={contact.name}
                      onChange={(e) => updateContact(idx, "name", e.target.value)}
                      className="w-full bg-[#240808] border border-white/20 rounded-lg p-2 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[#E7C970] font-bold mb-1">Role / Designation</label>
                    <input
                      type="text"
                      value={contact.role}
                      onChange={(e) => updateContact(idx, "role", e.target.value)}
                      className="w-full bg-[#240808] border border-white/20 rounded-lg p-2 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[#E7C970] font-bold mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={contact.phone}
                      onChange={(e) => updateContact(idx, "phone", e.target.value)}
                      className="w-full bg-[#240808] border border-white/20 rounded-lg p-2 text-white font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admin Security / Passcode */}
          <div className="p-6 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 space-y-4">
            <h2 className="font-royal text-lg font-bold text-[#F5E6B3] flex items-center gap-2 border-b border-white/10 pb-3">
              <Lock className="w-4 h-4 text-[#C9A84C]" />
              <span>Admin Console Security</span>
            </h2>

            <div className="max-w-xs text-xs">
              <label className="block uppercase font-bold text-[#C9A84C] mb-1">
                Admin Passcode / PIN
              </label>
              <input
                type="text"
                value={settings.adminPasscode}
                onChange={(e) => setSettings({ ...settings, adminPasscode: e.target.value })}
                className="w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white font-mono text-center tracking-widest font-bold focus:border-[#C9A84C] focus:outline-none"
              />
              <p className="text-[10px] text-white/50 mt-1">
                Use this PIN to log in to `/admin`.
              </p>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] hover:from-[#E7C970] hover:to-[#C9A84C] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save & Publish Changes</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
