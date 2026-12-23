"use server";

import { revalidatePath, updateTag } from "next/cache";
import { after } from "next/server";
import { SITE_URL } from "@/lib/site-url";
import { requireAdminAction } from "@/lib/auth/admin";
import { SITE_CONTENT_TAG } from "@/lib/data/site";
import {
  phoneRaw,
  toEnquiry,
  toGalleryItem,
  toLiveCounter,
  toPackage,
  toSettings,
  toTestimonial,
  whatsappNumber,
} from "@/lib/data/mappers";
import type {
  CateringPackage,
  Enquiry,
  GalleryItem,
  LiveCounter,
  SiteSettings,
  Testimonial,
} from "@/types";

/**
 * Everything the admin console reads and changes.
 *
 * Each function is a Server Action: callable from the browser, so each one
 * checks that the caller is a signed-in admin before doing anything, and treats
 * its arguments as untrusted. Writes go through the admin's own session, so
 * Row Level Security checks them a second time in the database.
 */

export type ActionResult = { ok: true } | { ok: false; error: string };

type Supabase = Awaited<ReturnType<typeof requireAdminAction>>["supabase"];

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isExisting = (id: unknown): id is string => typeof id === "string" && UUID.test(id);

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const strList = (v: unknown, maxItems: number, maxLen: number) =>
  Array.isArray(v) ? v.map((x) => str(x, maxLen)).filter(Boolean).slice(0, maxItems) : [];
const int = (v: unknown, min: number, max: number): number | null => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};

/** Images must be ours: site photos in /images or uploads in our Supabase bucket. */
function imageUrl(v: unknown): string | null {
  const url = str(v, 500);
  if (/^\/images\/[\w.-]+$/.test(url)) return url;
  const bucket = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/jmd-media/`;
  if (url.startsWith(bucket)) return url;
  return null;
}

/** Optional photo: empty is allowed, anything else must pass imageUrl(). */
function optionalImage(v: unknown): string | null {
  const url = str(v, 500);
  return url === "" ? "" : imageUrl(url);
}

const BUCKET = "jmd-media";

/** Path inside our bucket for an uploaded photo URL, or null if the URL is not one of our uploads. */
function bucketPath(url: unknown): string | null {
  if (typeof url !== "string") return null;
  const prefix = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`;
  if (!url.startsWith(prefix)) return null;
  const path = url.slice(prefix.length);
  return /^[\w-]+\/[\w.-]+$/.test(path) ? path : null;
}

/** True if any package, stall, gallery photo or website setting still shows this photo (or if we cannot tell). */
async function photoInUse(supabase: Supabase, url: string): Promise<boolean> {
  const [gallery, packages, stalls, settings] = await Promise.all([
    supabase.from("gallery").select("id").eq("image_url", url).limit(1),
    supabase.from("packages").select("id").eq("image_url", url).limit(1),
    supabase.from("live_counters").select("id").eq("image_url", url).limit(1),
    supabase.from("settings").select("hero_image, about_image, team_image").eq("id", 1).single(),
  ]);
  if (gallery.error || packages.error || stalls.error || settings.error) return true; // keep the file when unsure
  const s = settings.data;
  return (
    gallery.data.length > 0 ||
    packages.data.length > 0 ||
    stalls.data.length > 0 ||
    [s.hero_image, s.about_image, s.team_image].includes(url)
  );
}

/**
 * Deletes an uploaded photo from storage once nothing on the website uses it,
 * so replaced, removed or cancelled photos do not pile up in the bucket.
 */
async function removePhotoIfUnused(supabase: Supabase, url: unknown) {
  const path = bucketPath(url);
  if (!path || (await photoInUse(supabase, url as string))) return;
  const { data, error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error) console.error("admin: could not delete unused photo:", error.message);
  // Storage reports success even when the storage rules stopped the delete.
  else if (data.length === 0) console.error("admin: unused photo was not deleted (missing storage permission?):", path);
}

/** Called when an admin uploads a photo but then cancels or replaces it before saving. */
export async function discardUpload(url: string): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();
  if (!bucketPath(url)) return { ok: false, error: "Unknown photo." };
  await removePhotoIfUnused(supabase, url);
  return { ok: true };
}

/** Current photo of a row, to clean up after it is replaced or deleted. */
async function currentPhoto(supabase: Supabase, table: string, id: unknown): Promise<string> {
  if (!isExisting(id)) return "";
  const { data } = await supabase.from(table).select("image_url").eq("id", id).maybeSingle();
  return (data?.image_url as string | undefined) ?? "";
}

/** Only links to Google (Maps / Business profile) are accepted for the reviews link. */
function googleLink(v: unknown): string | null {
  const url = str(v, 500);
  if (url === "") return "";
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase();
    const ok =
      u.protocol === "https:" &&
      (host === "g.page" ||
        host === "maps.app.goo.gl" ||
        host === "goo.gl" ||
        host === "g.co" ||
        /(^|\.)google\.(com|co\.in)$/.test(host));
    return ok ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Public pages that show content from the database. */
const PUBLIC_PAGES = ["/", "/packages", "/gallery", "/about", "/contact"];

/** Makes the public website show the change straight away. */
function publish() {
  updateTag(SITE_CONTENT_TAG);
  revalidatePath("/", "layout");
  // On Vercel, the first visit after a change still gets the old copy of a page
  // while the new one is built. Opening every public page here takes that visit,
  // so real visitors see the change.
  if (process.env.VERCEL) after(refreshPublicPages);
}

async function refreshPublicPages() {
  const results = await Promise.allSettled(
    PUBLIC_PAGES.map((path) => fetch(SITE_URL + path, { cache: "no-store" }))
  );
  const failed = results.filter((r) => r.status === "rejected" || !r.value.ok).length;
  if (failed > 0) console.error(`admin: could not refresh ${failed} public page(s) after a change`);
}

function failed(what: string, error: { message: string }): ActionResult {
  console.error(`admin: ${what} failed:`, error.message);
  return { ok: false, error: `Could not ${what}. Please try again.` };
}

/** Next position at the end of a list (or the start, for newest-first lists). */
async function nextSortOrder(supabase: Supabase, table: string, atStart = false) {
  const { data } = await supabase
    .from(table)
    .select("sort_order")
    .order("sort_order", { ascending: atStart })
    .limit(1);
  const edge = data?.[0]?.sort_order ?? 0;
  return atStart ? edge - 1 : edge + 1;
}

const PHOTO_TABLES = ["gallery", "packages", "live_counters"];

async function remove(table: string, id: unknown, what: string): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();
  if (!isExisting(id)) return { ok: false, error: "Unknown item." };
  const photo = PHOTO_TABLES.includes(table) ? await currentPhoto(supabase, table, id) : "";
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return failed(`delete the ${what}`, error);
  await removePhotoIfUnused(supabase, photo);
  publish();
  return { ok: true };
}

/* ==================== ENQUIRIES ==================== */

export async function getEnquiries(): Promise<Enquiry[]> {
  const { supabase } = await requireAdminAction();
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error("Could not load enquiries.");
  return data.map(toEnquiry);
}

const STATUSES: Enquiry["status"][] = ["new", "contacted", "confirmed", "completed", "cancelled"];

export async function updateEnquiryStatus(id: string, status: Enquiry["status"]): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();
  if (!isExisting(id) || !STATUSES.includes(status)) return { ok: false, error: "Invalid status." };
  const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
  if (error) return failed("update the enquiry", error);
  revalidatePath("/admin", "layout"); // refresh the "new enquiries" badge
  return { ok: true };
}

/** Private notes on an enquiry, visible only to admins. */
export async function updateEnquiryNotes(id: string, notes: string): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();
  if (!isExisting(id)) return { ok: false, error: "Unknown enquiry." };
  const { error } = await supabase
    .from("enquiries")
    .update({ admin_notes: str(notes, 2000) })
    .eq("id", id);
  if (error) return failed("save the notes", error);
  return { ok: true };
}

export async function deleteEnquiry(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();
  if (!isExisting(id)) return { ok: false, error: "Unknown enquiry." };
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) return failed("delete the enquiry", error);
  revalidatePath("/admin", "layout"); // refresh the "new enquiries" badge
  return { ok: true };
}

/* ==================== PACKAGES ==================== */

export async function getPackages(): Promise<CateringPackage[]> {
  const { supabase } = await requireAdminAction();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .order("sort_order")
    .order("price_per_plate");
  if (error) throw new Error("Could not load packages.");
  return data.map(toPackage);
}

const PACKAGE_CATEGORIES: CateringPackage["category"][] = [
  "wedding", "reception", "birthday", "corporate", "traditional", "custom",
];

export async function savePackage(pkg: CateringPackage): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();

  const name = str(pkg?.name, 100);
  if (!name) return { ok: false, error: "Package name is required." };
  const price = int(pkg?.pricePerPlate, 0, 100000);
  if (price === null) return { ok: false, error: "Enter a valid price per plate." };
  const minGuests = int(pkg?.minGuests, 1, 100000);
  if (minGuests === null) return { ok: false, error: "Enter a valid minimum guest count." };
  const image = optionalImage(pkg?.image);
  if (image === null) return { ok: false, error: "Please upload the package photo with the Upload button." };

  const row = {
    name,
    tagline: str(pkg.tagline, 200),
    price_per_plate: price,
    min_guests: minGuests,
    category: PACKAGE_CATEGORIES.includes(pkg.category) ? pkg.category : "custom",
    image_url: image,
    courses: Array.isArray(pkg.courses)
      ? pkg.courses
          .map((c) => ({ category: str(c?.category, 100), items: strList(c?.items, 50, 200) }))
          .filter((c) => c.category)
          .slice(0, 20)
      : [],
    features: strList(pkg.features, 30, 200),
    is_popular: Boolean(pkg.isPopular),
    is_royal: Boolean(pkg.isRoyal),
    active: pkg.active !== false,
  };

  const oldPhoto = await currentPhoto(supabase, "packages", pkg.id);
  const { error } = isExisting(pkg.id)
    ? await supabase.from("packages").update(row).eq("id", pkg.id)
    : await supabase.from("packages").insert({ ...row, sort_order: await nextSortOrder(supabase, "packages") });
  if (error) return failed("save the package", error);
  if (oldPhoto !== image) await removePhotoIfUnused(supabase, oldPhoto);
  publish();
  return { ok: true };
}

export async function deletePackage(id: string): Promise<ActionResult> {
  return remove("packages", id, "package");
}

/* ==================== LIVE FOOD STALLS ==================== */

export async function getLiveCounters(): Promise<LiveCounter[]> {
  const { supabase } = await requireAdminAction();
  const { data, error } = await supabase.from("live_counters").select("*").order("sort_order");
  if (error) throw new Error("Could not load live food stalls.");
  return data.map(toLiveCounter);
}

export async function saveLiveCounter(counter: LiveCounter): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();

  const title = str(counter?.title, 100);
  if (!title) return { ok: false, error: "Stall name is required." };
  // An empty price means the stall is shown on the site but not offered in the cost estimator.
  const hasPrice = counter.pricePerPlate !== undefined && counter.pricePerPlate !== null && String(counter.pricePerPlate) !== "";
  const price = hasPrice ? int(counter.pricePerPlate, 0, 100000) : null;
  if (hasPrice && price === null) return { ok: false, error: "Enter a valid add-on price, or leave it empty." };
  const image = optionalImage(counter.image);
  if (image === null) return { ok: false, error: "Please upload the stall photo with the Upload button." };

  const row = {
    title,
    description: str(counter.description, 500),
    price_per_plate: price,
    items: strList(counter.items, 30, 200),
    image_url: image,
    popular: Boolean(counter.popular),
    active: counter.active !== false,
  };

  const oldPhoto = await currentPhoto(supabase, "live_counters", counter.id);
  const { error } = isExisting(counter.id)
    ? await supabase.from("live_counters").update(row).eq("id", counter.id)
    : await supabase.from("live_counters").insert({ ...row, sort_order: await nextSortOrder(supabase, "live_counters") });
  if (error) return failed("save the stall", error);
  if (oldPhoto !== image) await removePhotoIfUnused(supabase, oldPhoto);
  publish();
  return { ok: true };
}

export async function deleteLiveCounter(id: string): Promise<ActionResult> {
  return remove("live_counters", id, "stall");
}

/* ==================== GALLERY ==================== */

export async function getGallery(): Promise<GalleryItem[]> {
  const { supabase } = await requireAdminAction();
  const { data, error } = await supabase
    .from("gallery")
    .select("*")
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (error) throw new Error("Could not load the gallery.");
  return data.map(toGalleryItem);
}

const GALLERY_CATEGORIES: GalleryItem["category"][] = [
  "wedding", "buffet", "live-counters", "desserts", "outdoor", "corporate",
];

export async function saveGalleryItem(item: GalleryItem): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();

  const title = str(item?.title, 150);
  if (!title) return { ok: false, error: "Photo title is required." };
  const image = imageUrl(item.imageUrl);
  if (!image) return { ok: false, error: "Please upload the photo first." };

  const row = {
    title,
    category: GALLERY_CATEGORIES.includes(item.category) ? item.category : "wedding",
    image_url: image,
    description: str(item.description, 500),
    featured: Boolean(item.featured),
    active: item.active !== false,
  };

  const oldPhoto = await currentPhoto(supabase, "gallery", item.id);
  const { error } = isExisting(item.id)
    ? await supabase.from("gallery").update(row).eq("id", item.id)
    : await supabase.from("gallery").insert({ ...row, sort_order: await nextSortOrder(supabase, "gallery", true) });
  if (error) return failed("save the photo", error);
  if (oldPhoto !== image) await removePhotoIfUnused(supabase, oldPhoto);
  publish();
  return { ok: true };
}

export async function deleteGalleryItem(id: string): Promise<ActionResult> {
  return remove("gallery", id, "photo");
}

/* ==================== TESTIMONIALS ==================== */

export async function getTestimonials(): Promise<Testimonial[]> {
  const { supabase } = await requireAdminAction();
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (error) throw new Error("Could not load testimonials.");
  return data.map(toTestimonial);
}

export async function saveTestimonial(item: Testimonial): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();

  const name = str(item?.name, 100);
  const review = str(item?.review, 2000);
  if (!name || !review) return { ok: false, error: "Customer name and review are required." };
  const rating = int(item.rating, 1, 5);
  if (rating === null) return { ok: false, error: "Rating must be 1 to 5 stars." };
  const hasGuests = item.guestCount !== undefined && item.guestCount !== null && String(item.guestCount) !== "";
  const guestCount = hasGuests ? int(item.guestCount, 1, 100000) : null;

  const row = {
    name,
    location: str(item.location, 150),
    event_type: str(item.eventType, 150),
    guest_count: guestCount,
    rating,
    review,
    date_label: str(item.date, 50),
    active: item.active !== false,
  };

  const { error } = isExisting(item.id)
    ? await supabase.from("testimonials").update(row).eq("id", item.id)
    : await supabase.from("testimonials").insert({ ...row, sort_order: await nextSortOrder(supabase, "testimonials", true) });
  if (error) return failed("save the testimonial", error);
  publish();
  return { ok: true };
}

export async function deleteTestimonial(id: string): Promise<ActionResult> {
  return remove("testimonials", id, "testimonial");
}

/* ==================== BUSINESS SETTINGS ==================== */

export async function getSettings(): Promise<SiteSettings> {
  const { supabase } = await requireAdminAction();
  const { data, error } = await supabase.from("settings").select("*").eq("id", 1).single();
  if (error) throw new Error("Could not load settings.");
  return toSettings(data);
}

export async function saveSettings(s: SiteSettings): Promise<ActionResult> {
  const { supabase } = await requireAdminAction();

  const name = str(s?.name, 100);
  if (!name) return { ok: false, error: "Business name is required." };
  const primaryPhone = str(s.primaryPhone, 30);
  if (phoneRaw(primaryPhone).length !== 10) {
    return { ok: false, error: "Primary phone must be a 10-digit mobile number." };
  }
  const primaryWhatsapp = str(s.primaryWhatsapp, 20).replace(/\D/g, "") || whatsappNumber(primaryPhone);
  if (primaryWhatsapp.length < 11) {
    return { ok: false, error: "WhatsApp number must include the country code, e.g. 918529717845." };
  }

  const contacts = Array.isArray(s.contacts)
    ? s.contacts.slice(0, 10).map((c) => {
        const phone = str(c?.phone, 30);
        return {
          name: str(c?.name, 100),
          role: str(c?.role, 100),
          phone,
          phoneRaw: phoneRaw(phone),
          whatsapp: whatsappNumber(phone),
          bio: str(c?.bio, 1000),
        };
      })
    : [];
  if (contacts.some((c) => !c.name || c.phoneRaw.length !== 10)) {
    return { ok: false, error: "Every director needs a name and a 10-digit phone number." };
  }

  const heroImage = optionalImage(s.heroImage);
  const aboutImage = optionalImage(s.aboutImage);
  const teamImage = optionalImage(s.teamImage);
  if (heroImage === null || aboutImage === null || teamImage === null) {
    return { ok: false, error: "Please upload website photos with the Upload button." };
  }
  const fssaiNumber = str(s.fssaiNumber, 20).replace(/\s/g, "");
  if (fssaiNumber && !/^\d{14}$/.test(fssaiNumber)) {
    return { ok: false, error: "The FSSAI licence number has 14 digits." };
  }
  const googleProfileUrl = googleLink(s.googleProfileUrl);
  if (googleProfileUrl === null) {
    return { ok: false, error: "The Google link must be your Google Maps / Business profile link (https://...)." };
  }

  const { data: before } = await supabase
    .from("settings")
    .select("hero_image, about_image, team_image")
    .eq("id", 1)
    .single();

  const { error } = await supabase
    .from("settings")
    .update({
      name,
      short_name: str(s.shortName, 50) || name,
      tagline: str(s.tagline, 200),
      address: str(s.address, 300),
      city: str(s.city, 100),
      state: str(s.state, 100),
      pincode: str(s.pincode, 10),
      email: str(s.email, 200),
      business_hours: str(s.businessHours, 100),
      primary_phone: primaryPhone,
      primary_whatsapp: primaryWhatsapp,
      contacts,
      service_areas: strList(s.serviceAreas, 40, 100),
      event_types: strList(s.eventTypes, 30, 100),
      experience_years: int(s.experienceYears, 0, 200) ?? 0,
      events_completed: str(s.eventsCompleted, 20),
      rating: str(s.rating, 10),
      reviews_count: str(s.reviewsCount, 20),
      hero_image: heroImage,
      about_image: aboutImage,
      team_image: teamImage,
      fssai_number: fssaiNumber,
      google_profile_url: googleProfileUrl,
    })
    .eq("id", 1);
  if (error) return failed("save the settings", error);
  for (const photo of [before?.hero_image, before?.about_image, before?.team_image]) {
    if (photo && ![heroImage, aboutImage, teamImage].includes(photo)) await removePhotoIfUnused(supabase, photo);
  }
  publish();
  return { ok: true };
}
