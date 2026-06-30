import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Institutions du Congo",
  description: "Organisation institutionnelle et gouvernement de la République du Congo.",
};

const INSTITUTIONS = [
  { titre: "Le Président de la République", desc: "Chef de l'État, garant de la Constitution et de l'unité nationale." },
  { titre: "Le Gouvernement", desc: "Conduit la politique de la nation sous l'autorité du Premier ministre." },
  { titre: "Le Parlement", desc: "Composé de l'Assemblée nationale et du Sénat ; vote la loi et contrôle l'action gouvernementale." },
  { titre: "Le pouvoir judiciaire", desc: "Indépendant, il garantit l'application du droit et la protection des libertés." },
];

export default function CongoInstitutions() {
  return (
    <>
      <PageHeader
        eyebrow="République du Congo"
        title="Institutions & gouvernement"
        subtitle="L'organisation des pouvoirs publics de la République du Congo."
        breadcrumb={[{ label: "Congo" }, { label: "Institutions" }]}
      />
      <section className="container-page py-14">
        <div className="grid gap-5 sm:grid-cols-2">
          {INSTITUTIONS.map((i) => (
            <div key={i.titre} className="card p-6">
              <h2 className="font-display text-lg font-bold text-congo-green">{i.titre}</h2>
              <p className="mt-2 text-sm text-ink/70">{i.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
