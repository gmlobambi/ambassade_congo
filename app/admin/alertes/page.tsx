import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";

export default async function AdminAlertes() {
  const supabase = await createClient();
  const { data } = await supabase.from("alertes").select("*").order("created_at", { ascending: false });
  const rows = data ?? [];

  async function creer(formData: FormData) {
    "use server";
    const message = String(formData.get("message") ?? "").trim();
    const niveau = String(formData.get("niveau") ?? "info");
    if (!message) return;
    const sb = await createClient();
    await sb.from("alertes").insert({ message, niveau, actif: true });
    revalidatePath("/admin/alertes");
    revalidatePath("/", "layout");
  }

  async function toggle(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const actif = formData.get("actif") === "true";
    const sb = await createClient();
    await sb.from("alertes").update({ actif: !actif }).eq("id", id);
    revalidatePath("/admin/alertes");
    revalidatePath("/", "layout");
  }

  async function supprimer(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const sb = await createClient();
    await sb.from("alertes").delete().eq("id", id);
    revalidatePath("/admin/alertes");
    revalidatePath("/", "layout");
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Bandeau d'alerte consulaire</h1>
      <p className="mt-1 text-sm text-ink/60">Le bandeau actif le plus récent s'affiche en haut du site public.</p>

      <form action={creer} className="card mt-6 space-y-4 p-6">
        <div>
          <label className="field-label" htmlFor="message">Message</label>
          <textarea id="message" name="message" required rows={2} className="field-input resize-y" placeholder="Ex. Les bureaux seront fermés le 15 août." />
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="field-label" htmlFor="niveau">Niveau</label>
            <select id="niveau" name="niveau" className="field-input" defaultValue="info">
              <option value="info">Info</option>
              <option value="warning">Avertissement</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          <button className="btn-primary">Créer et activer</button>
        </div>
      </form>

      <div className="mt-6 space-y-3">
        {rows.map((a) => (
          <div key={a.id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
            <div className="flex-1">
              <p className="text-sm text-ink/80">{a.message}</p>
              <p className="mt-1 text-xs text-ink/45">{a.niveau} · {formatDate(a.created_at)}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${a.actif ? "bg-congo-green/15 text-congo-green" : "bg-ink/10 text-ink/55"}`}>
                {a.actif ? "Actif" : "Inactif"}
              </span>
              <form action={toggle}>
                <input type="hidden" name="id" value={a.id} />
                <input type="hidden" name="actif" value={String(a.actif)} />
                <button className="btn-outline px-3 py-1.5 text-xs">{a.actif ? "Désactiver" : "Activer"}</button>
              </form>
              <form action={supprimer}>
                <input type="hidden" name="id" value={a.id} />
                <button className="btn-red px-3 py-1.5 text-xs">Supprimer</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
