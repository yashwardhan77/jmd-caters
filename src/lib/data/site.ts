import "server-only";
import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import type { CateringPackage, Faq, GalleryItem, LiveCounter, SiteSettings, Testimonial } from "@/types";
import { toGalleryItem, toLiveCounter, toPackage, toSettings, toTestimonial } from "./mappers";

/**
 * Read-only data for the public website.
 *
 * Runs on the server only, with the publishable key, so Row Level Security
 * applies: visitors only ever get active rows. Results are cached and tagged
 * with SITE_CONTENT_TAG; admin changes expire that tag so the site updates.
 */

export const SITE_CONTENT_TAG = "site-content";

function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local"
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function cached<T>(name: string, fn: () => Promise<T>) {
  return unstable_cache(fn, ["site", name], {
    tags: [SITE_CONTENT_TAG],
    revalidate: 3600, // safety net; admin edits expire the tag immediately
  });
}

function fail(what: string, error: { message: string }): never {
  throw new Error(`Could not load ${what} from Supabase: ${error.message}`);
}

/* ---------------- settings ---------------- */

export const getSiteSettings = cached("settings", async (): Promise<SiteSettings> => {
  const { data, error } = await publicClient().from("settings").select("*").eq("id", 1).single();
  if (error) fail("business settings", error);

  return toSettings(data);
});

/* ---------------- packages ---------------- */

export const getPackages = cached("packages", async (): Promise<CateringPackage[]> => {
  const { data, error } = await publicClient()
    .from("packages")
    .select("*")
    .eq("active", true)
    .order("sort_order")
    .order("price_per_plate");
  if (error) fail("packages", error);

  return data.map(toPackage);
});

/* ---------------- live food stalls ---------------- */

export const getLiveCounters = cached("live-counters", async (): Promise<LiveCounter[]> => {
  const { data, error } = await publicClient()
    .from("live_counters")
    .select("*")
    .eq("active", true)
    .order("sort_order");
  if (error) fail("live food stalls", error);

  return data.map(toLiveCounter);
});

/* ---------------- gallery ---------------- */

export const getGallery = cached("gallery", async (): Promise<GalleryItem[]> => {
  const { data, error } = await publicClient()
    .from("gallery")
    .select("*")
    .eq("active", true)
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (error) fail("gallery", error);

  return data.map(toGalleryItem);
});

/* ---------------- testimonials ---------------- */

export const getTestimonials = cached("testimonials", async (): Promise<Testimonial[]> => {
  const { data, error } = await publicClient()
    .from("testimonials")
    .select("*")
    .eq("active", true)
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (error) fail("testimonials", error);

  return data.map(toTestimonial);
});

/* ---------------- FAQs ---------------- */

export const getFaqs = cached("faqs", async (): Promise<Faq[]> => {
  const { data, error } = await publicClient()
    .from("faqs")
    .select("id, question, answer")
    .eq("active", true)
    .order("sort_order");
  if (error) fail("FAQs", error);
  return data;
});
