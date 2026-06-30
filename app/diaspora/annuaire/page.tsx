import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { AnnuaireForm } from "@/components/AnnuaireForm";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Annuaire de la diaspora",
  description: "Annuaire des Congolais, entreprises et associations de la diaspora au Maroc.",
};

const TYPE_LABEL: Record<string, string> = {
  "auto-entrepreneur": "Auto-entrepreneur",
  entreprise: "Entreprise",
  association: "Association",
};

export default async function AnnuairePage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("annuaire")
    .select("id, nom, type, activite, ville, telephone, email, description")
    .eq("valide", true)
    .order("nom", { ascending: true });
  const entrees = data ?? [];

  return (
    <>
      <PageHeader
        eyebrow="Diaspora"
        title="Annuaire de la communauté"
        subtitle="Retrouvez les ressortissants, entreprises et associations congolaises au Maroc, et inscrivez-vous."
        breadcrumb={[{ label: "Diaspora" }, { label: "Annuaire" }]}
      />

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h2 className="font-display text-2xl font-bold">Membres de l'annuaire</h2>
          {entrees.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {entrees.map((e) => (
                <div key={e.id} className="card p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold">{e.nom}</h3>
                    <span className="rounded-full bg-cream-deep px-2.5 py-1 text-xs font-medium text-ink/60">{TYPE_LABEL[e.type] ?? e.type}</span>
                  </div>
                  {e.activite && <p className="mt-1 text-sm text-congo-green">{e.activite}</p>}
                  {e.ville && <p className="text-sm text-ink/55">{e.ville}</p>}
                  {e.description && <p className="mt-2 text-sm text-ink/70">{e.description}</p>}
                  <div className="mt-2 space-y-0.5 text-sm text-ink/60">
                    {e.telephone && <p>📞 {e.telephone}</p>}
                    {e.email && <p>✉️ {e.email}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card mt-6 p-10 text-center text-ink/55">
              L'annuaire est en cours de constitution. Soyez parmi les premiers à vous inscrire !
            </div>
          )}
        </div>

        <aside>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">S'inscrire à l'annuaire</h2>
            <p className="mt-1 text-sm text-ink/60">Votre fiche sera publiée après validation.</p>
            <div className="mt-5">
              <AnnuaireForm />
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
