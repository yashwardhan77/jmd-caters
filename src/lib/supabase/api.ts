import { supabase, isSupabaseConfigured } from "./client";
import { CateringPackage, Enquiry, GalleryItem, Testimonial, LiveCounter, BusinessSettings } from "@/types";
import { INITIAL_PACKAGES, INITIAL_GALLERY, INITIAL_TESTIMONIALS, LIVE_COUNTERS, BUSINESS_INFO } from "../constants";

const STORAGE_KEYS = {
  PACKAGES: "jmd_packages_data",
  GALLERY: "jmd_gallery_data",
  TESTIMONIALS: "jmd_testimonials_data",
  ENQUIRIES: "jmd_enquiries_data",
  COUNTERS: "jmd_live_counters_data",
  SETTINGS: "jmd_business_settings_data",
};

// Default initial settings
export const DEFAULT_SETTINGS: BusinessSettings = {
  name: BUSINESS_INFO.name,
  tagline: BUSINESS_INFO.tagline,
  address: BUSINESS_INFO.address,
  city: BUSINESS_INFO.city,
  state: BUSINESS_INFO.state,
  pincode: BUSINESS_INFO.pincode,
  email: BUSINESS_INFO.email,
  primaryPhone: BUSINESS_INFO.primaryPhone,
  primaryWhatsapp: BUSINESS_INFO.primaryWhatsapp,
  contacts: BUSINESS_INFO.contacts,
  adminPasscode: "7777",
};

// Safe LocalStorage helpers
function getLocalItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocalItem<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("Local storage write failed:", e);
  }
}

/* ==================== PACKAGES API ==================== */
export async function getPackages(): Promise<CateringPackage[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("packages")
        .select("*")
        .order("price_per_plate", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((d) => ({
          id: String(d.id),
          name: d.name,
          tagline: d.tagline || d.description || "",
          pricePerPlate: Number(d.price_per_plate || d.price || 0),
          minGuests: Number(d.min_guests || 100),
          isPopular: Boolean(d.is_popular),
          isRoyal: Boolean(d.is_royal),
          category: d.category || "wedding",
          image: d.image_url || "/images/hero_wedding_catering.jpg",
          courses: Array.isArray(d.courses) ? d.courses : [],
          features: Array.isArray(d.features) ? d.features : [],
          active: d.active !== false,
        }));
      }
    } catch (e) {
      console.warn("Supabase packages fetch failed, using local store", e);
    }
  }
  return getLocalItem<CateringPackage[]>(STORAGE_KEYS.PACKAGES, INITIAL_PACKAGES);
}

export async function savePackage(pkg: CateringPackage): Promise<{ success: boolean; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const dbRow = {
        name: pkg.name,
        tagline: pkg.tagline,
        price_per_plate: pkg.pricePerPlate,
        min_guests: pkg.minGuests,
        is_popular: pkg.isPopular,
        is_royal: pkg.isRoyal,
        category: pkg.category,
        image_url: pkg.image,
        courses: pkg.courses,
        features: pkg.features,
        active: pkg.active,
      };

      if (pkg.id && !pkg.id.startsWith("pkg-custom-")) {
        const { error } = await supabase.from("packages").update(dbRow).eq("id", pkg.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("packages").insert([dbRow]);
        if (error) throw error;
      }
    } catch (e: any) {
      console.warn("Supabase package save failed, saving locally:", e);
    }
  }

  const current = getLocalItem<CateringPackage[]>(STORAGE_KEYS.PACKAGES, INITIAL_PACKAGES);
  const exists = current.some((p) => p.id === pkg.id);
  const updated = exists ? current.map((p) => (p.id === pkg.id ? pkg : p)) : [pkg, ...current];
  setLocalItem(STORAGE_KEYS.PACKAGES, updated);
  return { success: true };
}

export async function deletePackage(id: string): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("packages").delete().eq("id", id);
    } catch (e) {
      console.warn("Supabase package delete failed:", e);
    }
  }
  const current = getLocalItem<CateringPackage[]>(STORAGE_KEYS.PACKAGES, INITIAL_PACKAGES);
  setLocalItem(STORAGE_KEYS.PACKAGES, current.filter((p) => p.id !== id));
  return { success: true };
}

/* ==================== LIVE COUNTERS API ==================== */
export async function getLiveCounters(): Promise<LiveCounter[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("live_counters")
        .select("*")
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((d) => ({
          id: String(d.id),
          title: d.title,
          description: d.description || "",
          pricePerPlate: Number(d.price_per_plate || 50),
          items: Array.isArray(d.items) ? d.items : [],
          image: d.image_url || "/images/live_chaat_counter.jpg",
          popular: Boolean(d.popular),
          active: d.active !== false,
        }));
      }
    } catch (e) {
      console.warn("Supabase live counters fetch error:", e);
    }
  }
  return getLocalItem<LiveCounter[]>(STORAGE_KEYS.COUNTERS, LIVE_COUNTERS);
}

export async function saveLiveCounter(counter: LiveCounter): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const dbRow = {
        title: counter.title,
        description: counter.description,
        price_per_plate: counter.pricePerPlate || 50,
        items: counter.items,
        image_url: counter.image,
        popular: counter.popular,
        active: counter.active !== false,
      };

      if (counter.id && !counter.id.startsWith("cnt-custom-")) {
        await supabase.from("live_counters").update(dbRow).eq("id", counter.id);
      } else {
        await supabase.from("live_counters").insert([dbRow]);
      }
    } catch (e) {
      console.warn("Supabase live counter save error:", e);
    }
  }

  const current = getLocalItem<LiveCounter[]>(STORAGE_KEYS.COUNTERS, LIVE_COUNTERS);
  const exists = current.some((c) => c.id === counter.id);
  const updated = exists ? current.map((c) => (c.id === counter.id ? counter : c)) : [counter, ...current];
  setLocalItem(STORAGE_KEYS.COUNTERS, updated);
  return { success: true };
}

export async function deleteLiveCounter(id: string): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("live_counters").delete().eq("id", id);
    } catch (e) {
      console.warn("Supabase live counter delete error:", e);
    }
  }
  const current = getLocalItem<LiveCounter[]>(STORAGE_KEYS.COUNTERS, LIVE_COUNTERS);
  setLocalItem(STORAGE_KEYS.COUNTERS, current.filter((c) => c.id !== id));
  return { success: true };
}

/* ==================== GALLERY API ==================== */
export async function getGallery(): Promise<GalleryItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((d) => ({
          id: String(d.id),
          title: d.title || d.caption || "Event Moment",
          category: d.category || "wedding",
          imageUrl: d.image_url || "/images/hero_wedding_catering.jpg",
          description: d.description || "",
          featured: Boolean(d.featured),
        }));
      }
    } catch (e) {
      console.warn("Supabase gallery fetch failed, using local store", e);
    }
  }
  return getLocalItem<GalleryItem[]>(STORAGE_KEYS.GALLERY, INITIAL_GALLERY);
}

export async function saveGalleryItem(item: GalleryItem): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from("gallery").insert([
        {
          title: item.title,
          category: item.category,
          image_url: item.imageUrl,
          description: item.description,
          featured: item.featured,
        },
      ]);
      if (error) console.warn("Supabase gallery insert error:", error);
    } catch (e) {
      console.warn("Supabase gallery error:", e);
    }
  }
  const current = getLocalItem<GalleryItem[]>(STORAGE_KEYS.GALLERY, INITIAL_GALLERY);
  setLocalItem(STORAGE_KEYS.GALLERY, [item, ...current]);
  return { success: true };
}

export async function deleteGalleryItem(id: string): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("gallery").delete().eq("id", id);
    } catch (e) {
      console.warn("Supabase delete failed:", e);
    }
  }
  const current = getLocalItem<GalleryItem[]>(STORAGE_KEYS.GALLERY, INITIAL_GALLERY);
  setLocalItem(STORAGE_KEYS.GALLERY, current.filter((g) => g.id !== id));
  return { success: true };
}

/* ==================== TESTIMONIALS API ==================== */
export async function getTestimonials(): Promise<Testimonial[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((d) => ({
          id: String(d.id),
          name: d.name,
          location: d.location || "Rajasthan",
          eventType: d.event_type || "Event",
          guestCount: d.guest_count,
          rating: Number(d.rating || 5),
          review: d.review || "",
          date: d.date || "Recent",
        }));
      }
    } catch (e) {
      console.warn("Supabase testimonials fetch failed, using local store", e);
    }
  }
  return getLocalItem<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
}

export async function saveTestimonial(item: Testimonial): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("testimonials").insert([
        {
          name: item.name,
          location: item.location,
          event_type: item.eventType,
          rating: item.rating,
          review: item.review,
        },
      ]);
    } catch (e) {
      console.warn("Supabase testimonial error:", e);
    }
  }
  const current = getLocalItem<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
  setLocalItem(STORAGE_KEYS.TESTIMONIALS, [item, ...current]);
  return { success: true };
}

/* ==================== ENQUIRIES API ==================== */
export async function createEnquiry(enquiry: Omit<Enquiry, "id" | "createdAt" | "status">): Promise<{ success: boolean; id: string; error?: string }> {
  const id = "enq-" + Date.now().toString(36) + Math.random().toString(36).substr(2, 4);
  const newEnquiry: Enquiry = {
    ...enquiry,
    id,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from("enquiries").insert([
        {
          name: enquiry.name,
          phone: enquiry.phone,
          email: enquiry.email || null,
          event_type: enquiry.eventType,
          event_date: enquiry.eventDate,
          guests: enquiry.guestCount,
          package_preference: enquiry.packagePreference || null,
          venue_city: enquiry.venueCity,
          message: enquiry.message || null,
          status: "new",
        },
      ]);
      if (error) console.warn("Supabase enquiry insert warning:", error);
    } catch (e: any) {
      console.warn("Supabase enquiry insert failed, storing locally:", e);
    }
  }

  const current = getLocalItem<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  setLocalItem(STORAGE_KEYS.ENQUIRIES, [newEnquiry, ...current]);
  return { success: true, id };
}

export async function getEnquiries(): Promise<Enquiry[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((d) => ({
          id: String(d.id),
          name: d.name,
          phone: d.phone,
          email: d.email || "",
          eventType: d.event_type || "Event",
          eventDate: d.event_date || "",
          guestCount: Number(d.guests || d.guest_count || 0),
          packagePreference: d.package_preference || "",
          venueCity: d.venue_city || "Jhalawar",
          message: d.message || "",
          status: d.status || "new",
          createdAt: d.created_at || new Date().toISOString(),
        }));
      }
    } catch (e) {
      console.warn("Supabase enquiries fetch failed, using local store", e);
    }
  }

  const local = getLocalItem<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  if (local.length === 0) {
    const demo: Enquiry[] = [
      {
        id: "enq-demo-1",
        name: "Vikramaditya Singh",
        phone: "+91 94141 23456",
        email: "vikram.hada@example.com",
        eventType: "Grand Wedding & Reception",
        eventDate: "2026-11-24",
        guestCount: 850,
        packagePreference: "Royal Gold Wedding Feast",
        venueCity: "Jhalawar Palace Garden",
        message: "Looking for royal Rajasthani Dal Baati counter + live Chaat & Pasta stalls for 850 guests.",
        status: "new",
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      },
      {
        id: "enq-demo-2",
        name: "Sunita Choudhary",
        phone: "+91 98290 87654",
        email: "sunita.choudhary@example.com",
        eventType: "Ring Ceremony / Sangeet",
        eventDate: "2026-10-15",
        guestCount: 300,
        packagePreference: "Silver Grand Buffet",
        venueCity: "Kota Resort",
        message: "Please quote with live mocktail counter and dessert lounge.",
        status: "contacted",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
    ];
    setLocalItem(STORAGE_KEYS.ENQUIRIES, demo);
    return demo;
  }
  return local;
}

export async function updateEnquiryStatus(id: string, status: Enquiry["status"]): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("enquiries").update({ status }).eq("id", id);
    } catch (e) {
      console.warn("Supabase update status failed:", e);
    }
  }
  const current = getLocalItem<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  setLocalItem(
    STORAGE_KEYS.ENQUIRIES,
    current.map((e) => (e.id === id ? { ...e, status } : e))
  );
  return { success: true };
}

export async function deleteEnquiry(id: string): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("enquiries").delete().eq("id", id);
    } catch (e) {
      console.warn("Supabase delete enquiry failed:", e);
    }
  }
  const current = getLocalItem<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  setLocalItem(
    STORAGE_KEYS.ENQUIRIES,
    current.filter((e) => e.id !== id)
  );
  return { success: true };
}

/* ==================== SETTINGS API ==================== */
export async function getSettings(): Promise<BusinessSettings> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("settings")
        .select("*")
        .eq("id", 1)
        .single();

      if (!error && data && data.settings_json) {
        return data.settings_json as BusinessSettings;
      }
    } catch (e) {
      console.warn("Supabase settings fetch failed:", e);
    }
  }
  return getLocalItem<BusinessSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
}

export async function saveSettings(settings: BusinessSettings): Promise<{ success: boolean }> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("settings").upsert({
        id: 1,
        settings_json: settings,
        updated_at: new Date().toISOString(),
      });
    } catch (e) {
      console.warn("Supabase settings save failed:", e);
    }
  }
  setLocalItem(STORAGE_KEYS.SETTINGS, settings);
  return { success: true };
}
