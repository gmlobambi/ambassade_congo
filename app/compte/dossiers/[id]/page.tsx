import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { STATUT_LABELS } from "@/lib/types";
import { formatDateTime, formatDate } from "@/lib/format";
import { CitizenReply } from "@/components/compte/CitizenReply";
import { DocUpload } from "@/components/compte/DocUpload";

type Props = { params: Promise<{ id: string }> };

export default async function CompteDossier({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: dossier } = await supabase.from("dossiers").select("*").eq("id", id).maybeSingle();
  if (!dossier) notFound();

  // Marque les retours de l'ambassade comme lus
  await supabase.from("dossier_messages").update({ lu: true }).eq("dossier_id", id).eq("auteur", "agent").eq("lu", false);

  const [{ data: etapes }, { data: messages }, { data: documents }] = await Promise.all([
    supabase.from("dossier_etapes").select("*").eq("dossier_id", id).order("created_at", { ascending: true }),
    supabase.from("dossier_messages").select("*").eq("dossier_id", id).order("created_at", { ascending: true }),
    supabase.from("documents_dossier").select("*").eq("dossier_id", id).order("uploaded_at", { ascending: false }),
  ]);

  // URLs signées pour les pièces téléversées par le citoyen (dans son dossier uid/)
  const docLinks: Record<string, string> = {};
  for (const d of documents ?? []) {
    if (d.storage_path?.startsWith(`${user!.id}/`)) {
      const { data: signed } = await supabase.storage.from("documents-dossiers").createSignedUrl(d.storage_path, 3600);
      if (signed?.signedUrl) docLinks[d.id] = signed.signedUrl;
    }
  }

  return (
    <div className="container-page max-w-4xl py-12">
      <Link href="/compte" className="text-sm text-ink/55 hover:text-congo-green">← Mon espace</Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-ink/50">{dossier.numero}</p>
          <h1 className="font-display text-3xl font-bold">{dossier.type_service}</h1>
          <p className="mt-1 text-sm text-ink/55">Déposé le {formatDate(dossier.created_at)}</p>
        </div>
        <span className="rounded-full bg-congo-green/10 px-3 py-1.5 text-sm font-semibold text-congo-green">
          {STATUT_LABELS[dossier.statut] ?? dossier.statut}
        </span>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Retours de l'ambassade */}
        <section>
          <h2 className="font-display text-xl font-bold">Échanges avec l'ambassade</h2>
          <div className="mt-4 space-y-3">
            {(messages ?? []).length === 0 && (
              <p className="card p-5 text-sm text-ink/55">Aucun message pour l'instant. Vous serez notifié des retours de l'ambassade.</p>
            )}
            {(messages ?? []).map((m) => (
              <div
                key={m.id}
                className={`rounded-2xl p-4 text-sm ${m.auteur === "agent" ? "bg-cream-deep" : "ml-8 bg-congo-green/10"}`}
              >
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink/45">
                  {m.auteur === "agent" ? "Ambassade" : "Vous"} · {formatDateTime(m.created_at)}
                </p>
                <p className="text-ink/85">{m.message}</p>
              </div>
            ))}
          </div>
          <CitizenReply dossierId={dossier.id} />
        </section>

        {/* Suivi + documents */}
        <aside className="space-y-8">
          <div>
            <h2 className="font-display text-xl font-bold">Suivi</h2>
            <ol className="mt-4 space-y-4 border-l-2 border-sand pl-5">
              {(etapes ?? []).map((e) => (
                <li key={e.id} className="relative">
                  <span className="absolute -left-[26px] top-1 grid h-4 w-4 place-items-center rounded-full bg-congo-green ring-4 ring-cream" />
                  <p className="text-sm font-semibold text-ink">{STATUT_LABELS[e.statut] ?? e.statut}</p>
                  {e.note && <p className="text-sm text-ink/65">{e.note}</p>}
                  <p className="text-xs text-ink/45">{formatDateTime(e.created_at)}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold">Mes documents</h2>
            <div className="mt-4 space-y-2">
              {(documents ?? []).map((d) => (
                <div key={d.id} className="flex items-center justify-between gap-2 rounded-xl border border-sand bg-white px-3 py-2 text-sm">
                  <span className="truncate text-ink/75">{d.nom_fichier}</span>
                  {docLinks[d.id] ? (
                    <a href={docLinks[d.id]} target="_blank" rel="noopener noreferrer" className="shrink-0 font-semibold text-congo-green hover:underline">Ouvrir</a>
                  ) : (
                    <span className="shrink-0 text-xs text-ink/40">{d.type_doc === "preuve_paiement" ? "preuve" : "—"}</span>
                  )}
                </div>
              ))}
              <div className="mt-3">
                <DocUpload dossierId={dossier.id} />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
