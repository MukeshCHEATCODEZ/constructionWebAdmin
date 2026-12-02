import { redirect } from "next/navigation";
import { requireAdminUser } from "@/lib/supabase/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdminUser();
  if (!user) {
    redirect("/admin/login");
  }

  return <AdminShell userEmail={user.email || "Admin"}>{children}</AdminShell>;
}
