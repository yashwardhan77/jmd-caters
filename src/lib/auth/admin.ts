import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
}

/**
 * The signed-in admin, or null. A user counts as an admin only if listed in
 * public.admin_users. getUser() checks the session with Supabase Auth, so a
 * forged cookie does not pass.
 */
export const getAdmin = cache(async (): Promise<AdminUser | null> => {
  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: row } = await supabase
    .from("admin_users")
    .select("full_name")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!row) return null;

  return { id: user.id, email: user.email ?? "", fullName: row.full_name };
});

/** For admin pages: sends anyone who is not an admin to the login page. */
export async function requireAdminPage(): Promise<AdminUser> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** For admin Server Actions: fails loudly if the caller is not an admin. */
export async function requireAdminAction() {
  const admin = await getAdmin();
  if (!admin) throw new Error("Not authorized. Please sign in again.");
  const supabase = await createSessionClient();
  return { admin, supabase };
}
