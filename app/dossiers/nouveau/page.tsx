import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { NouveauDossierForm } from "@/components/NouveauDossierForm";

export const metadata: Metadata = {
  title: "Déposer un dossier",
  description: "Déposez un dossier consulaire en ligne et choisissez votre mode de paiement.",
};

export default function NouveauDossierPage() {
  return (
    <>
      <PageHeader
        eyebrow="Mes démarches"
        title="Déposer un dossier consulaire"
        subtitle="Renseignez votre demande et choisissez votre mode de paiement : virement bancaire ou espèces à l'ambassade."
        breadcrumb={[{ label: "Dossiers" }, { label: "Nouveau dossier" }]}
      />
      <section className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="card p-6 sm:p-8">
          <NouveauDossierForm />
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-lg font-bold">Comment ça marche</h2>
            <ol className="mt-4 space-y-3 text-sm text-ink/70">
              <li className="flex gap-3"><span className="font-bold text-congo-green">1.</span> Renseignez votre demande.</li>
              <li className="flex gap-3"><span className="font-bold text-congo-green">2.</span> Choisissez le paiement (virement ou espèces).</li>
              <li className="flex gap-3"><span className="font-bold text-congo-green">3.</span> Recevez votre numéro de dossier.</li>
              <li className="flex gap-3"><span className="font-bold text-congo-green">4.</span> Suivez l'instruction en ligne.</li>
            </ol>
          </div>
          <div className="card bg-cream-deep p-6 text-sm text-ink/70">
            Aucun dossier n'est instruit sans validation du paiement par un agent consulaire.
          </div>
        </aside>
      </section>
    </>
  );
}
