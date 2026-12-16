"use client";

import { useEffect, useState } from "react";
import { getSettings, saveSettings } from "@/lib/actions/admin";
import type { BusinessContact, SiteSettings } from "@/types";
import Image from "next/image";
import ImageUploadButton from "@/components/admin/ImageUploadButton";
import { Save, Phone, MapPin, Sparkles, CheckCircle2, BarChart3, List, Plus, Trash2, ImageIcon, ShieldCheck } from "lucide-react";

const inputClass =
  "w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none";
const labelClass = "block uppercase font-bold text-[#C9A84C] mb-1";
const sectionClass = "p-6 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 space-y-4";
const headingClass =
  "font-royal text-lg font-bold text-[#F5E6B3] flex items-center gap-2 border-b border-white/10 pb-3";

const toLines = (list: string[]) => list.join("\n");
const fromLines = (text: string) =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className={labelClass}>
        {label}
        {required && " *"}
      </label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

function PhotoField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className={labelClass}>{label}</label>
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#140303] border border-white/15">
        {value ? (
          <Image src={value} alt={label} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-white/40 text-center px-4">
            <ImageIcon className="w-6 h-6" />
            <span>Not set</span>
          </div>
        )}
      </div>
      <p className="text-[11px] text-white/50">{hint}</p>
      <div className="flex gap-2">
        <ImageUploadButton folder="general" label={value ? "Replace" : "Upload"} onUploaded={onChange} />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="px-3 py-2 rounded-xl bg-red-950/50 hover:bg-red-900 text-red-300 font-semibold"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [serviceAreasText, setServiceAreasText] = useState("");
  const [eventTypesText, setEventTypesText] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    getSettings()
      .then((data) => {
        setSettings(data);
        setServiceAreasText(toLines(data.serviceAreas));
        setEventTypesText(toLines(data.eventTypes));
      })
      .catch(() => setLoadError(true));
  }, []);

  if (loadError) {
    return <div className="text-center py-12 text-red-300 text-xs">Could not load settings. Please refresh the page.</div>;
  }
  if (!settings) {
    return <div className="text-center py-12 text-white/50 text-xs">Loading settings...</div>;
  }

  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) =>
    setSettings({ ...settings, [key]: value });

  const updateContact = (index: number, field: keyof BusinessContact, value: string) => {
    set(
      "contacts",
      settings.contacts.map((c, i) => (i === index ? { ...c, [field]: value } : c))
    );
  };

  const addContact = () =>
    set("contacts", [...settings.contacts, { name: "", role: "", phone: "", phoneRaw: "", whatsapp: "", bio: "" }]);

  const removeContact = (index: number) => {
    if (!confirm(`Remove ${settings.contacts[index].name || "this director"} from the website?`)) return;
    set(
      "contacts",
      settings.contacts.filter((_, i) => i !== index)
    );
  };

  const handleSave = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const result = await saveSettings({
      ...settings,
      serviceAreas: fromLines(serviceAreasText),
      eventTypes: fromLines(eventTypesText),
    });
    setSaving(false);
    if (!result.ok) {
      alert(result.error);
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">Configuration Console</span>
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">Business Profile & Contact Settings</h1>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-300 text-xs font-bold animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4" />
            <span>Saved. The website is updated.</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-8 text-xs">
        {/* General */}
        <div className={sectionClass}>
          <h2 className={headingClass}>
            <Sparkles className="w-4 h-4 text-[#C9A84C]" />
            <span>General Business Information</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Business Name" required value={settings.name} onChange={(v) => set("name", v)} />
            <Field label="Short Name" value={settings.shortName} onChange={(v) => set("shortName", v)} />
            <div className="sm:col-span-2">
              <Field label="Tagline / Motto" value={settings.tagline} onChange={(v) => set("tagline", v)} />
            </div>
            <Field label="Official Email" type="email" value={settings.email} onChange={(v) => set("email", v)} />
            <Field
              label="Business Hours"
              placeholder="e.g. 8:00 AM – 10:30 PM (All 7 Days)"
              value={settings.businessHours}
              onChange={(v) => set("businessHours", v)}
            />
          </div>
        </div>

        {/* Address & primary contact */}
        <div className={sectionClass}>
          <h2 className={headingClass}>
            <MapPin className="w-4 h-4 text-[#C9A84C]" />
            <span>Address & Main Contact Number</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Field label="Full Address" value={settings.address} onChange={(v) => set("address", v)} />
            </div>
            <Field label="City" value={settings.city} onChange={(v) => set("city", v)} />
            <Field label="State" value={settings.state} onChange={(v) => set("state", v)} />
            <Field label="Pincode" value={settings.pincode} onChange={(v) => set("pincode", v)} />
            <div />
            <Field
              label="Main Phone Number"
              required
              placeholder="e.g. +91 85297 17845"
              value={settings.primaryPhone}
              onChange={(v) => set("primaryPhone", v)}
            />
            <Field
              label="Main WhatsApp Number (with 91)"
              placeholder="e.g. 918529717845"
              value={settings.primaryWhatsapp}
              onChange={(v) => set("primaryWhatsapp", v)}
            />
          </div>
        </div>

        {/* Directors */}
        <div className={sectionClass}>
          <div className={`${headingClass} justify-between`}>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C9A84C]" />
              <span>Directors & Managers (shown on the website)</span>
            </span>
            <button
              type="button"
              onClick={addContact}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-sans font-semibold"
            >
              <Plus className="w-3.5 h-3.5 text-[#C9A84C]" />
              Add
            </button>
          </div>

          <div className="space-y-4">
            {settings.contacts.map((contact, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#180404] border border-white/10 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Field label="Name" required value={contact.name} onChange={(v) => updateContact(idx, "name", v)} />
                  <Field label="Role / Designation" value={contact.role} onChange={(v) => updateContact(idx, "role", v)} />
                  <Field
                    label="Phone Number"
                    required
                    placeholder="e.g. +91 97722 31100"
                    value={contact.phone}
                    onChange={(v) => updateContact(idx, "phone", v)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Short Bio (About page)</label>
                  <textarea
                    rows={2}
                    value={contact.bio ?? ""}
                    onChange={(e) => updateContact(idx, "bio", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeContact(idx)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-950/50 hover:bg-red-900 text-red-300 font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Website photos */}
        <div className={sectionClass}>
          <h2 className={headingClass}>
            <ImageIcon className="w-4 h-4 text-[#C9A84C]" />
            <span>Website Photos</span>
          </h2>
          <p className="text-white/60">
            Use real photos from your own events. Photos are cropped to 4:3 and compressed automatically.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <PhotoField
              label="Homepage photo"
              hint="First photo visitors see. A full buffet or a busy live counter works well."
              value={settings.heroImage}
              onChange={(v) => set("heroImage", v)}
            />
            <PhotoField
              label="About page photo"
              hint="Your kitchen team at work, or a setup you are proud of."
              value={settings.aboutImage}
              onChange={(v) => set("aboutImage", v)}
            />
            <PhotoField
              label="Team photo"
              hint="The directors together. Shown on the About page."
              value={settings.teamImage}
              onChange={(v) => set("teamImage", v)}
            />
          </div>
        </div>

        {/* Trust details */}
        <div className={sectionClass}>
          <h2 className={headingClass}>
            <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
            <span>Licence & Google Reviews</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field
              label="FSSAI Licence Number (14 digits)"
              placeholder="Shown in the footer when filled"
              value={settings.fssaiNumber}
              onChange={(v) => set("fssaiNumber", v)}
            />
            <Field
              label="Google Maps / Business Profile Link"
              placeholder="e.g. https://maps.app.goo.gl/..."
              value={settings.googleProfileUrl}
              onChange={(v) => set("googleProfileUrl", v)}
            />
          </div>
        </div>

        {/* Homepage figures */}
        <div className={sectionClass}>
          <h2 className={headingClass}>
            <BarChart3 className="w-4 h-4 text-[#C9A84C]" />
            <span>Figures Shown on the Homepage</span>
          </h2>
          <p className="text-white/60">
            Only enter numbers you can stand behind. The Google rating is shown only when the Google link above is
            filled, so visitors can check it.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Field
              label="Years of Experience"
              type="number"
              value={settings.experienceYears}
              onChange={(v) => set("experienceYears", Number(v) || 0)}
            />
            <Field label="Events Completed" placeholder="e.g. 850+" value={settings.eventsCompleted} onChange={(v) => set("eventsCompleted", v)} />
            <Field label="Google Rating" placeholder="e.g. 4.8" value={settings.rating} onChange={(v) => set("rating", v)} />
            <Field label="Google Reviews Count" placeholder="e.g. 120" value={settings.reviewsCount} onChange={(v) => set("reviewsCount", v)} />
          </div>
        </div>

        {/* Lists */}
        <div className={sectionClass}>
          <h2 className={headingClass}>
            <List className="w-4 h-4 text-[#C9A84C]" />
            <span>Lists (one per line)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Service Areas</label>
              <textarea rows={8} value={serviceAreasText} onChange={(e) => setServiceAreasText(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Event Types (booking form & estimator)</label>
              <textarea rows={8} value={eventTypesText} onChange={(e) => setEventTypesText(e.target.value)} className={inputClass} />
            </div>
          </div>
        </div>

        <p className="text-[11px] text-white/50">
          Admin logins are managed in Supabase (Authentication → Users, plus the admin_users table).
        </p>

        {/* Save */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] hover:from-[#E7C970] hover:to-[#C9A84C] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg transition-all disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save & Publish Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
