import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";

type Account = {
  id: string;
  full_name: string | null;
  email: string;
  role: string;
  status: string;
  created_at: string;
};

export default async function AdminComptes() {
  const supabase = await createClient();
  const { data } = await supabase.rpc("admin_list_accounts");
  const accounts = (data ?? []) as Account[];

  async function toggleStatus(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const current = String(formData.get("status"));
    const sb = await createClient();
    await sb.rpc("admin_set_account_status", {
      target: id,
      new_status: current === "active" ? "disabled" : "active",
    });
    revalidatePath("/admin/comptes");
  }

  async function deleteAccount(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const sb = await createClient();
    await sb.rpc("admin_delete_account", { target: id });
    revalidatePath("/admin/comptes");
  }

  const citoyens = accounts.filter((a) => a.role === "citoyen");
  const staff = accounts.filter((a) => a.role !== "citoyen");

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Comptes</h1>
      <p className="mt-1 text-sm text-ink/60">
        {citoyens.length} compte(s) citoyen · {staff.length} compte(s) personnel. Les comptes citoyens sont activés automatiquement.
      </p>

      <section className="mt-6">
        <h2 className="font-display text-lg font-bold">Citoyens</h2>
        <div className="mt-3 space-y-2">
          {citoyens.length === 0 && <div className="card p-6 text-center text-ink/55">Aucun compte citoyen.</div>}
          {citoyens.map((a) => (
            <div key={a.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">{a.full_name ?? "—"}</p>
                <p className="text-sm text-ink/55">{a.email} · inscrit le {formatDate(a.created_at)}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${a.status === "active" ? "bg-congo-green/15 text-congo-green" : "bg-congo-red/15 text-congo-red"}`}>
                  {a.status === "active" ? "Actif" : "Désactivé"}
                </span>
                <form action={toggleStatus}>
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="status" value={a.status} />
                  <button className="btn-outline px-3 py-1.5 text-xs">{a.status === "active" ? "Désactiver" : "Réactiver"}</button>
                </form>
                <form action={deleteAccount}>
                  <input type="hidden" name="id" value={a.id} />
                  <button className="btn-red px-3 py-1.5 text-xs">Supprimer</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </section>

      {staff.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-lg font-bold">Personnel (agents / admin)</h2>
          <div className="mt-3 space-y-2">
            {staff.map((a) => (
              <div key={a.id} className="card flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold">{a.full_name ?? "—"} <span className="ml-1 rounded bg-cream-deep px-2 py-0.5 text-xs capitalize text-ink/60">{a.role}</span></p>
                  <p className="text-sm text-ink/55">{a.email}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
