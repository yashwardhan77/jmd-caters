"use server";

import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { createSessionClient } from "@/lib/supabase/server";
import { requireAdminAction } from "@/lib/auth/admin";

export type SignInResult = { ok: false; error: string };

/** Signs a director in with email and password. Only users in admin_users get in. */
export async function signIn(email: string, password: string): Promise<SignInResult> {
  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!cleanEmail || typeof password !== "string" || !password) {
    return { ok: false, error: "Please enter your email and password." };
  }

  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
  if (error || !data.user) {
    return { ok: false, error: "Wrong email or password." };
  }

  const { data: row } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (!row) {
    await supabase.auth.signOut();
    return { ok: false, error: "This account does not have admin access." };
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export type ChangePasswordResult = { ok: true } | { ok: false; error: string };

/** Lets a signed-in admin change their own password, after confirming the current one. */
export async function changePassword(currentPassword: string, newPassword: string): Promise<ChangePasswordResult> {
  const { admin, supabase } = await requireAdminAction();

  if (typeof newPassword !== "string" || newPassword.length < 10) {
    return { ok: false, error: "The new password must be at least 10 characters long." };
  }
  if (newPassword.length > 72) {
    return { ok: false, error: "The new password is too long (72 characters at most)." };
  }
  if (newPassword === currentPassword) {
    return { ok: false, error: "The new password must be different from the current one." };
  }

  // Check the current password with a separate client, so the session cookies stay as they are.
  const checker = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
  const { error: wrong } = await checker.auth.signInWithPassword({
    email: admin.email,
    password: typeof currentPassword === "string" ? currentPassword : "",
  });
  if (wrong) return { ok: false, error: "Your current password is not correct." };
  // "local" ends only this check's session; the default would sign the admin out everywhere.
  await checker.auth.signOut({ scope: "local" });

  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) {
    console.error("changePassword failed:", error.message);
    return { ok: false, error: "Could not change the password. Please try a stronger one." };
  }
  return { ok: true };
}
