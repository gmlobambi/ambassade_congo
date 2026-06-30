import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EnregistrementForm } from "@/components/EnregistrementForm";

export const metadata: Metadata = {
  title: "Enregistrement consulaire",
  description:
    "Formulaire d'enregistrement consulaire pour les ressortissants congolais résidant au Maroc.",
};

export default function EnregistrementPage() {
  return (
    <>
      <PageHeader
        eyebrow="Démarche en ligne"
        title="Enregistrement consulaire"
        subtitle="Tout ressortissant congolais arrivant au Maroc est invité à se signaler auprès de l'ambassade. L'enregistrement est valable 1 an et doit être mis à jour en cas de changement de situation."
        breadcrumb={[{ label: "Enregistrement" }]}
      />

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="card p-6 sm:p-8">
          <EnregistrementForm />
        </div>

        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-lg font-bold">Bon à savoir</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/70">
              <li className="flex gap-2"><span className="text-congo-green">●</span> Un numéro d'enregistrement unique vous est attribué.</li>
              <li className="flex gap-2"><span className="text-congo-green">●</span> Un email de confirmation vous est envoyé.</li>
              <li className="flex gap-2"><span className="text-congo-green">●</span> Votre dossier est ensuite validé par un agent consulaire.</li>
              <li className="flex gap-2"><span className="text-congo-green">●</span> Vos données sont traitées de manière confidentielle (RGPD & loi 09-08).</li>
            </ul>
          </div>
          <div className="card bg-cream-deep p-6">
            <h2 className="font-display text-lg font-bold">Besoin d'aide ?</h2>
            <p className="mt-2 text-sm text-ink/70">
              Le service consulaire est à votre disposition pour vous accompagner dans vos démarches.
            </p>
            <a href="/contact" className="btn-outline mt-4">Contacter l'ambassade</a>
          </div>
        </aside>
      </section>
    </>
  );
}
