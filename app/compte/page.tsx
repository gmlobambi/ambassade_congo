import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { STATUT_LABELS } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { DeleteAccount } from "@/components/compte/DeleteAccount";

function expiryInfo(createdAt: string) {
  const exp = new Date(createdAt);
  exp.setFullYear(exp.getFullYear() + 1);
  const days = Math.ceil((exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  return { exp, days, soon: days <= 30 };
}

export default async function CompteDashboard() {
  const supabase = await createClient();

  // Rattache les demandes faites avec le même email avant le compte
  await supabase.rpc("link_my_records");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: enregistrements }, { data: dossiers }] = await Promise.all([
    supabase.from("enregistrements").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }),
    supabase.from("dossiers").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }),
  ]);

  const enrs = enregistrements ?? [];
  const doss = dossiers ?? [];
  const aRenouveler = enrs.filter((e) => expiryInfo(e.created_at).soon);

  return (
    <div className="container-page py-12">
      <h1 className="font-display text-3xl font-bold">Mon espace</h1>
      <p className="mt-1 text-ink/60">Suivez vos enregistrements et vos dossiers consulaires.</p>

      {aRenouveler.length > 0 && (
        <div className="mt-6 rounded-2xl border border-congo-gold/50 bg-congo-gold/10 p-5">
          <h2 className="font-display text-lg font-bold">Renouvellement à prévoir</h2>
          <p className="mt-1 text-sm text-ink/75">
            {aRenouveler.length} enregistrement(s) consulaire(s) arrivent à expiration (validité 1 an).
            Pensez à le(s) renouveler.
          </p>
          <Link href="/enregistrement" className="btn-gold mt-3">Renouveler mon enregistrement</Link>
        </div>
      )}

      {/* Dossiers */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Mes dossiers</h2>
          <Link href="/dossiers/nouveau" className="btn-outline">Nouveau dossier</Link>
        </div>
        {doss.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {doss.map((d) => (
              <Link key={d.id} href={`/compte/dossiers/${d.id}`} className="card p-5 transition hover:shadow-[var(--shadow-lift)]">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs text-ink/50">{d.numero}</p>
                  <span className="rounded-full bg-congo-green/10 px-2.5 py-1 text-xs font-semibold text-congo-green">
                    {STATUT_LABELS[d.statut] ?? d.statut}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-lg font-bold">{d.type_service}</h3>
                <p className="mt-1 text-sm text-ink/55">Déposé le {formatDate(d.created_at)}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-congo-green">Voir le détail & les retours →</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card mt-5 p-8 text-center text-ink/55">
            Aucun dossier pour le moment.{" "}
            <Link href="/dossiers/nouveau" className="font-semibold text-congo-green hover:underline">Déposer un dossier</Link>
          </div>
        )}
      </section>

      {/* Enregistrements */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Mes enregistrements consulaires</h2>
        {enrs.length > 0 ? (
          <div className="mt-5 space-y-3">
            {enrs.map((e) => {
              const { exp, soon } = expiryInfo(e.created_at);
              return (
                <div key={e.id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <p className="font-mono text-xs text-ink/50">{e.numero}</p>
                    <h3 className="font-display text-lg font-bold">{e.prenom} {e.nom}</h3>
                    <p className="text-sm text-ink/55">{e.ville_maroc} · valable jusqu'au {formatDate(exp.toISOString())}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {soon && <span className="rounded-full bg-congo-gold/20 px-2.5 py-1 text-xs font-semibold text-ink">À renouveler</span>}
                    <span className="rounded-full bg-congo-green/10 px-2.5 py-1 text-xs font-semibold text-congo-green">
                      {STATUT_LABELS[e.statut] ?? e.statut}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card mt-5 p-8 text-center text-ink/55">
            Aucun enregistrement.{" "}
            <Link href="/enregistrement" className="font-semibold text-congo-green hover:underline">S'enregistrer</Link>
          </div>
        )}
      </section>

      {/* Compte */}
      <section className="mt-12 border-t border-sand pt-8">
        <h2 className="font-display text-lg font-bold">Mon compte</h2>
        <p className="mt-1 text-sm text-ink/60">Gestion de votre compte et de vos données personnelles.</p>
        <div className="mt-4">
          <DeleteAccount />
        </div>
      </section>
    </div>
  );
}
