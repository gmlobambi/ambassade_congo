import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [enrAttente, enrTotal, dossiers, messages, actus] = await Promise.all([
    supabase.from("enregistrements").select("*", { count: "exact", head: true }).eq("statut", "en_attente_validation"),
    supabase.from("enregistrements").select("*", { count: "exact", head: true }),
    supabase.from("dossiers").select("*", { count: "exact", head: true }),
    supabase.from("messages_contact").select("*", { count: "exact", head: true }).eq("traite", false),
    supabase.from("actualites").select("*", { count: "exact", head: true }),
  ]);

  const stats = [
    { label: "Enregistrements à valider", value: enrAttente.count ?? 0, href: "/admin/enregistrements", accent: "text-congo-red" },
    { label: "Enregistrements (total)", value: enrTotal.count ?? 0, href: "/admin/enregistrements", accent: "text-congo-green" },
    { label: "Dossiers", value: dossiers.count ?? 0, href: "/admin/dossiers", accent: "text-ink" },
    { label: "Messages non traités", value: messages.count ?? 0, href: "/admin/dossiers", accent: "text-congo-gold" },
    { label: "Actualités", value: actus.count ?? 0, href: "/admin/actualites", accent: "text-ink" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Tableau de bord</h1>
      <p className="mt-1 text-sm text-ink/60">Vue d'ensemble de l'activité consulaire.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card p-5 transition hover:shadow-[var(--shadow-lift)]">
            <p className={`font-display text-3xl font-bold ${s.accent}`}>{s.value}</p>
            <p className="mt-1 text-sm text-ink/60">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/admin/actualites" className="card flex items-center justify-between p-5 hover:border-congo-green">
          <span className="font-semibold">Publier une actualité</span><span className="text-congo-green">→</span>
        </Link>
        <Link href="/admin/alertes" className="card flex items-center justify-between p-5 hover:border-congo-green">
          <span className="font-semibold">Gérer le bandeau d'alerte</span><span className="text-congo-green">→</span>
        </Link>
        <Link href="/admin/enregistrements" className="card flex items-center justify-between p-5 hover:border-congo-green">
          <span className="font-semibold">Valider les enregistrements</span><span className="text-congo-green">→</span>
        </Link>
        <Link href="/admin/parametres" className="card flex items-center justify-between p-5 hover:border-congo-green">
          <span className="font-semibold">Paramètres de l'ambassade</span><span className="text-congo-green">→</span>
        </Link>
      </div>
    </div>
  );
}
