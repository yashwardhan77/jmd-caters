import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client with the secret key: full access, bypasses Row Level Security.
 * Server only. Use it only where the server itself must act, never with input
 * that has not been checked.
 */
export function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("SUPABASE_SECRET_KEY is not set");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
