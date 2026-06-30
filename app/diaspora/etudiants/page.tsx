import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Espace étudiants",
  description: "Bourses, équivalences et accompagnement des étudiants congolais au Maroc.",
};

const RUBRIQUES = [
  { titre: "Bourses d'études", desc: "Informations sur les bourses Congo → Maroc et les dispositifs de coopération universitaire." },
  { titre: "Équivalence de diplômes", desc: "Procédure de reconnaissance et d'équivalence des diplômes entre les deux pays." },
  { titre: "Universités partenaires", desc: "Contacts des établissements marocains accueillant des étudiants congolais." },
  { titre: "Accueil & intégration", desc: "Démarches d'installation, logement et vie étudiante au Maroc." },
];

const FAQ = [
  { q: "Comment renouveler mon inscription consulaire en tant qu'étudiant ?", r: "Mettez à jour votre enregistrement consulaire chaque année via le formulaire en ligne." },
  { q: "Qui contacter pour une attestation de prise en charge ?", r: "Adressez votre demande au service consulaire via le formulaire de contact." },
];

export default function EtudiantsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Diaspora"
        title="Espace étudiants"
        subtitle="L'ambassade accompagne les étudiants congolais tout au long de leur parcours au Maroc."
        breadcrumb={[{ label: "Diaspora" }, { label: "Étudiants" }]}
      />
      <section className="container-page py-14">
        <div className="grid gap-5 sm:grid-cols-2">
          {RUBRIQUES.map((r) => (
            <div key={r.titre} className="card p-6">
              <h2 className="font-display text-lg font-bold text-congo-green">{r.titre}</h2>
              <p className="mt-2 text-sm text-ink/70">{r.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 font-display text-2xl font-bold">Questions fréquentes</h2>
        <div className="mt-6 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="card group p-5">
              <summary className="cursor-pointer list-none font-semibold text-ink">{f.q}</summary>
              <p className="mt-2 text-sm text-ink/70">{f.r}</p>
            </details>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/contact" className="btn-primary">Contacter le service étudiants</Link>
        </div>
      </section>
    </>
  );
}
