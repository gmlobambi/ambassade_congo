import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { STATUT_LABELS } from "@/lib/types";
import { formatDate } from "@/lib/format";

const BADGE: Record<string, string> = {
  en_attente_validation: "bg-congo-gold/20 text-ink",
  valide: "bg-congo-green/15 text-congo-green",
  rejete: "bg-congo-red/15 text-congo-red",
  expire: "bg-ink/10 text-ink/60",
};

export default async function AdminEnregistrements() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("enregistrements")
    .select("*")
    .order("created_at", { ascending: false });
  const rows = data ?? [];

  async function setStatut(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const statut = String(formData.get("statut"));
    const sb = await createClient();
    await sb.from("enregistrements").update({ statut }).eq("id", id);
    revalidatePath("/admin/enregistrements");
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Enregistrements consulaires</h1>
      <p className="mt-1 text-sm text-ink/60">{rows.length} enregistrement(s).</p>

      <div className="mt-6 space-y-3">
        {rows.length === 0 && <div className="card p-8 text-center text-ink/55">Aucun enregistrement.</div>}
        {rows.map((r) => (
          <div key={r.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-ink/50">{r.numero}</p>
                <h2 className="font-display text-lg font-bold">{r.prenom} {r.nom}</h2>
                <p className="text-sm text-ink/60">
                  Passeport {r.passeport} · {r.ville_maroc} · {r.raison_sejour}
                </p>
                <p className="mt-1 text-sm text-ink/60">{r.email} · {r.telephone}</p>
                <p className="mt-1 text-xs text-ink/45">Reçu le {formatDate(r.created_at)}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${BADGE[r.statut] ?? "bg-ink/10"}`}>
                {STATUT_LABELS[r.statut] ?? r.statut}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <form action={setStatut}>
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="statut" value="valide" />
                <button className="btn-primary px-4 py-1.5 text-xs">Valider</button>
              </form>
              <form action={setStatut}>
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="statut" value="rejete" />
                <button className="btn-red px-4 py-1.5 text-xs">Rejeter</button>
              </form>
              <form action={setStatut}>
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="statut" value="en_attente_validation" />
                <button className="btn-outline px-4 py-1.5 text-xs">Remettre en attente</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
