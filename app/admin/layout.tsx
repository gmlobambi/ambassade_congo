import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata = { title: "Administration" };

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile: { full_name: string | null; role: string } | null = null;
  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("full_name, role")
      .eq("id", user.id)
      .single();
    profile = data;
  }

  const isStaff = profile && ["agent", "admin"].includes(profile.role);

  // Page de connexion (pas de session staff) : rendu simple sans coquille.
  if (!isStaff) {
    return <div className="bg-cream">{children}</div>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream-deep lg:flex-row">
      <AdminSidebar name={profile!.full_name ?? "Agent"} role={profile!.role} />
      <div className="flex-1 overflow-x-hidden">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
