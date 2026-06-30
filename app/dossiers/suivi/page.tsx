import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SuiviForm } from "@/components/SuiviForm";

export const metadata: Metadata = {
  title: "Suivi de dossier",
  description: "Suivez l'avancement de votre dossier consulaire à l'aide de votre numéro.",
};

export default function SuiviPage() {
  return (
    <>
      <PageHeader
        eyebrow="Mes démarches"
        title="Suivi de dossier"
        subtitle="Saisissez votre numéro de dossier pour consulter son statut et l'historique des étapes."
        breadcrumb={[{ label: "Dossiers" }, { label: "Suivi" }]}
      />
      <section className="container-page max-w-3xl py-14">
        <div className="card p-6 sm:p-8">
          <SuiviForm />
        </div>
        <p className="mt-6 text-center text-sm text-ink/55">
          Vous n'avez pas encore de dossier ?{" "}
          <a href="/dossiers/nouveau" className="font-semibold text-congo-green hover:underline">Déposer un dossier</a>
        </p>
      </section>
    </>
  );
}
