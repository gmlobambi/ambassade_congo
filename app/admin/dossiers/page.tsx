import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { STATUT_LABELS } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/format";
import { sendEmail, emailLayout } from "@/lib/email";

const DOSSIER_STATUTS = [
  "recu",
  "en_cours",
  "en_attente_piece",
  "en_attente_verification_paiement",
  "pret",
  "cloture",
  "rejete",
];

type Msg = { id: string; dossier_id: string; auteur: string; message: string; created_at: string };

export default async function AdminDossiers() {
  const supabase = await createClient();
  const [{ data: dossiers }, { data: messages }, { data: docs }, { data: threads }] = await Promise.all([
    supabase.from("dossiers").select("*").order("created_at", { ascending: false }),
    supabase.from("messages_contact").select("*").order("created_at", { ascending: false }),
    supabase.from("documents_dossier").select("dossier_id, storage_path").eq("type_doc", "preuve_paiement"),
    supabase.from("dossier_messages").select("*").order("created_at", { ascending: true }),
  ]);

  const preuves: Record<string, string> = {};
  for (const doc of docs ?? []) {
    const { data: signed } = await supabase.storage.from("preuves-paiement").createSignedUrl(doc.storage_path, 3600);
    if (signed?.signedUrl) preuves[doc.dossier_id] = signed.signedUrl;
  }

  const msgByDossier: Record<string, Msg[]> = {};
  for (const m of (threads ?? []) as Msg[]) {
    (msgByDossier[m.dossier_id] ??= []).push(m);
  }

  async function updateStatut(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const statut = String(formData.get("statut"));
    const note = String(formData.get("note") ?? "");
    const sb = await createClient();
    await sb.from("dossiers").update({ statut }).eq("id", id);
    await sb.from("dossier_etapes").insert({ dossier_id: id, statut, note: note || null });
    // Notifie le citoyen du changement de statut
    const { data: d } = await sb.from("dossiers").select("numero, type_service, email").eq("id", id).single();
    if (d?.email) {
      await sendEmail({
        to: d.email,
        subject: `Mise à jour de votre dossier ${d.numero}`,
        html: emailLayout(
          "Votre dossier a évolué",
          `<p>Le statut de votre dossier <strong>${d.type_service}</strong> (${d.numero}) est désormais :</p>
           <p style="font-size:18px;font-weight:bold;color:#009543">${STATUT_LABELS[statut] ?? statut}</p>
           ${note ? `<p>Note de l'ambassade : ${note}</p>` : ""}
           <p>Connectez-vous à votre espace pour suivre votre dossier.</p>`,
        ),
      });
    }
    revalidatePath("/admin/dossiers");
  }

  async function repondre(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const message = String(formData.get("message") ?? "").trim();
    if (!message) return;
    const sb = await createClient();
    await sb.from("dossier_messages").insert({ dossier_id: id, auteur: "agent", message });
    const { data: d } = await sb.from("dossiers").select("numero, type_service, email").eq("id", id).single();
    if (d?.email) {
      await sendEmail({
        to: d.email,
        subject: `Nouveau message de l'ambassade — dossier ${d.numero}`,
        html: emailLayout(
          "Nouveau message de l'ambassade",
          `<p>L'ambassade vous a adressé un message concernant votre dossier <strong>${d.type_service}</strong> (${d.numero}) :</p>
           <blockquote style="border-left:3px solid #009543;padding-left:12px;color:#333">${message}</blockquote>
           <p>Connectez-vous à votre espace pour répondre.</p>`,
        ),
      });
    }
    revalidatePath("/admin/dossiers");
  }

  async function marquerTraite(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const sb = await createClient();
    await sb.from("messages_contact").update({ traite: true }).eq("id", id);
    revalidatePath("/admin/dossiers");
  }

  return (
    <div className="space-y-12">
      <section>
        <h1 className="font-display text-2xl font-bold">Dossiers consulaires</h1>
        <p className="mt-1 text-sm text-ink/60">{dossiers?.length ?? 0} dossier(s).</p>
        <div className="mt-6 space-y-3">
          {(dossiers ?? []).length === 0 && <div className="card p-8 text-center text-ink/55">Aucun dossier.</div>}
          {(dossiers ?? []).map((d) => (
            <div key={d.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-ink/50">{d.numero}</p>
                  <h2 className="font-display text-lg font-bold">{d.type_service} — {d.nom}</h2>
                  <p className="text-sm text-ink/60">{d.email} · Paiement : {d.mode_paiement === "especes" ? "espèces" : "virement"}{d.montant_paye ? ` · ${d.montant_paye} MAD` : ""}</p>
                  <p className="mt-1 text-xs text-ink/45">Reçu le {formatDate(d.created_at)}</p>
                  {preuves[d.id] && (
                    <a href={preuves[d.id]} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-lg border border-sand bg-white p-1.5 pr-3 text-xs font-medium text-congo-green hover:border-congo-green">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={preuves[d.id]} alt="Preuve de paiement" className="h-10 w-10 rounded object-cover" />
                      Voir la preuve de paiement
                    </a>
                  )}
                </div>
                <span className="rounded-full bg-congo-green/10 px-3 py-1 text-xs font-semibold text-congo-green">
                  {STATUT_LABELS[d.statut] ?? d.statut}
                </span>
              </div>

              <form action={updateStatut} className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                <input type="hidden" name="id" value={d.id} />
                <select name="statut" defaultValue={d.statut} className="field-input sm:max-w-xs">
                  {DOSSIER_STATUTS.map((s) => <option key={s} value={s}>{STATUT_LABELS[s] ?? s}</option>)}
                </select>
                <input name="note" placeholder="Note (facultatif)" className="field-input flex-1" />
                <button className="btn-primary whitespace-nowrap px-4 py-2 text-xs">Mettre à jour</button>
              </form>

              {/* Échanges avec le citoyen */}
              <div className="mt-4 border-t border-sand pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/45">Échanges avec le citoyen</p>
                <div className="mt-2 space-y-2">
                  {(msgByDossier[d.id] ?? []).length === 0 && <p className="text-sm text-ink/45">Aucun échange.</p>}
                  {(msgByDossier[d.id] ?? []).map((m) => (
                    <div key={m.id} className={`rounded-lg p-2.5 text-sm ${m.auteur === "agent" ? "bg-congo-green/10" : "bg-cream-deep"}`}>
                      <span className="text-xs font-medium text-ink/45">{m.auteur === "agent" ? "Ambassade" : "Citoyen"} · {formatDateTime(m.created_at)}</span>
                      <p className="text-ink/80">{m.message}</p>
                    </div>
                  ))}
                </div>
                <form action={repondre} className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <input type="hidden" name="id" value={d.id} />
                  <input name="message" placeholder="Répondre au citoyen (notifié par email)…" className="field-input flex-1" />
                  <button className="btn-outline whitespace-nowrap px-4 py-2 text-xs">Envoyer</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold">Messages de contact</h2>
        <div className="mt-6 space-y-3">
          {(messages ?? []).length === 0 && <div className="card p-8 text-center text-ink/55">Aucun message.</div>}
          {(messages ?? []).map((m) => (
            <div key={m.id} className={`card p-5 ${m.traite ? "opacity-60" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{m.nom} <span className="font-normal text-ink/55">· {m.email}</span></h3>
                  {m.objet && <p className="text-sm font-medium text-congo-green">{m.objet}</p>}
                  <p className="mt-1 text-sm text-ink/70">{m.message}</p>
                  <p className="mt-1 text-xs text-ink/45">{formatDate(m.created_at)}</p>
                </div>
                {!m.traite && (
                  <form action={marquerTraite}>
                    <input type="hidden" name="id" value={m.id} />
                    <button className="btn-outline px-3 py-1.5 text-xs">Marquer traité</button>
                  </form>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
