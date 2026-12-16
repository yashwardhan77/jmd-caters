import AdminShell from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/auth/admin";
import { createSessionClient } from "@/lib/supabase/server";

/** Every console page is checked on the server: only signed-in admins get past this. */
export default async function AdminConsoleLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminPage();

  const supabase = await createSessionClient();
  const { count } = await supabase
    .from("enquiries")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  return (
    <AdminShell admin={{ fullName: admin.fullName, email: admin.email }} newEnquiries={count ?? 0}>
      {children}
    </AdminShell>
  );
}
