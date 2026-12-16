"use server";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { after } from "next/server";
import { notifyNewEnquiry } from "@/lib/notify";
import { createServiceClient } from "@/lib/supabase/service";

/**
 * Saves a booking enquiry from the public website.
 *
 * Runs on the server, and is the only way enquiries reach the database:
 * visitors cannot insert them directly. Every field is untrusted, so it is
 * checked here, and repeat submissions are limited per visitor and per phone.
 */

const LIMIT_PER_VISITOR_PER_HOUR = 5;
const LIMIT_PER_PHONE_PER_DAY = 3;

export interface EnquiryInput {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string; // YYYY-MM-DD
  guestCount: number;
  packagePreference: string;
  venueCity: string;
  message: string;
  /** Hidden field. People never see it; spam bots fill it in. */
  website?: string;
}

export type EnquiryResult = { ok: true } | { ok: false; error: string };

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Today's date in India, as YYYY-MM-DD. */
function todayInIndia(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

/** Accepts Indian mobile numbers with or without +91 and spaces; returns "+91 XXXXX XXXXX". */
function normalizePhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

/** One-way hash of the visitor's IP, so the raw address is never stored. */
async function visitorHash(): Promise<string | null> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "";
  if (!ip) return null;
  return createHmac("sha256", process.env.SUPABASE_SECRET_KEY ?? "jmd").update(ip).digest("hex").slice(0, 32);
}

export async function submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  // Bots fill every field. Pretend it worked so they do not retry.
  if (text(input?.website, 200)) return { ok: true };

  const name = text(input?.name, 100);
  if (name.length < 2) return { ok: false, error: "Please enter your full name." };

  const phone = normalizePhone(text(input?.phone, 30));
  if (!phone) return { ok: false, error: "Please enter a valid 10-digit mobile number." };

  const eventType = text(input?.eventType, 100);
  if (!eventType) return { ok: false, error: "Please choose the type of event." };

  const eventDate = text(input?.eventDate, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || Number.isNaN(Date.parse(eventDate))) {
    return { ok: false, error: "Please choose your event date." };
  }
  const today = todayInIndia();
  const maxDate = `${Number(today.slice(0, 4)) + 3}${today.slice(4)}`;
  if (eventDate < today) return { ok: false, error: "The event date cannot be in the past." };
  if (eventDate > maxDate) return { ok: false, error: "Please choose a date within the next 3 years." };

  const guestCount = Math.round(Number(input?.guestCount));
  if (!Number.isFinite(guestCount) || guestCount < 10 || guestCount > 20000) {
    return { ok: false, error: "Please enter the number of guests (10 to 20,000)." };
  }

  let supabase;
  try {
    supabase = createServiceClient();
  } catch {
    console.error("submitEnquiry: Supabase is not configured");
    return { ok: false, error: "Booking is temporarily unavailable. Please call or WhatsApp us directly." };
  }

  // Limit repeat submissions (spam, or an impatient double-click).
  const ipHash = await visitorHash();
  const hourAgo = new Date(Date.now() - 3600_000).toISOString();
  const dayAgo = new Date(Date.now() - 86400_000).toISOString();
  const [byVisitor, byPhone] = await Promise.all([
    ipHash
      ? supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", hourAgo)
      : Promise.resolve({ count: 0, error: null }),
    supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("phone", phone).gte("created_at", dayAgo),
  ]);
  if (byVisitor.error || byPhone.error) {
    console.error("submitEnquiry: rate check failed:", byVisitor.error?.message ?? byPhone.error?.message);
    return { ok: false, error: "Something went wrong. Please call or WhatsApp us directly." };
  }
  if ((byPhone.count ?? 0) >= LIMIT_PER_PHONE_PER_DAY || (byVisitor.count ?? 0) >= LIMIT_PER_VISITOR_PER_HOUR) {
    return {
      ok: false,
      error: "We have already received your enquiry and will call you soon. For anything urgent, please call or WhatsApp us.",
    };
  }

  const enquiry = {
    name,
    phone,
    eventType,
    eventDate,
    guestCount,
    packagePreference: text(input?.packagePreference, 100) || null,
    venueCity: text(input?.venueCity, 150) || "Jhalawar",
    message: text(input?.message, 2000) || null,
  };
  const { error } = await supabase.from("enquiries").insert({
    name: enquiry.name,
    phone: enquiry.phone,
    event_type: enquiry.eventType,
    event_date: enquiry.eventDate,
    guest_count: enquiry.guestCount,
    package_preference: enquiry.packagePreference,
    venue_city: enquiry.venueCity,
    message: enquiry.message,
    ip_hash: ipHash,
  });

  if (error) {
    console.error("submitEnquiry: insert failed:", error.message);
    return { ok: false, error: "Something went wrong. Please call or WhatsApp us directly." };
  }

  // Email the team after the visitor already has their answer.
  after(() => notifyNewEnquiry(enquiry));
  return { ok: true };
}
