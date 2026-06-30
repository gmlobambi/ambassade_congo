import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Investir au Congo",
  description: "Cadre légal, secteurs porteurs et opportunités d'investissement en République du Congo.",
};

const SECTEURS = [
  { titre: "Énergie & hydrocarbures", desc: "Pétrole, gaz et développement des énergies renouvelables." },
  { titre: "Agriculture & agro-industrie", desc: "Terres fertiles et fort potentiel de transformation locale." },
  { titre: "Forêt & bois", desc: "Filière bois durable et certification environnementale." },
  { titre: "Infrastructures & transport", desc: "Corridor logistique entre l'Atlantique et l'Afrique centrale." },
  { titre: "Numérique & télécoms", desc: "Économie numérique en pleine croissance." },
  { titre: "Tourisme", desc: "Écotourisme et valorisation du patrimoine naturel." },
];

export default function CongoInvestir() {
  return (
    <>
      <PageHeader
        eyebrow="République du Congo"
        title="Investir au Congo"
        subtitle="Un cadre incitatif et des secteurs porteurs au cœur de l'Afrique centrale."
        breadcrumb={[{ label: "Congo" }, { label: "Investir" }]}
      />
      <section className="container-page py-14">
        <div className="prose-congo max-w-3xl text-lg">
          <p>
            La République du Congo offre un cadre d'investissement attractif, porté par une position
            géographique stratégique, des ressources naturelles abondantes et une volonté de
            diversification économique. Le Code des investissements garantit des avantages fiscaux et
            douaniers aux porteurs de projets.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTEURS.map((s) => (
            <div key={s.titre} className="card p-6">
              <h2 className="font-display text-lg font-bold text-congo-green">{s.titre}</h2>
              <p className="mt-2 text-sm text-ink/70">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-congo-green-deep p-8 text-cream">
          <h2 className="font-display text-xl font-bold text-white">Accompagnement des investisseurs</h2>
          <p className="mt-2 max-w-2xl text-cream/80">
            Le service économique de l'ambassade oriente les investisseurs marocains souhaitant
            développer des projets au Congo et facilite la mise en relation avec les institutions compétentes.
          </p>
          <Link href="/contact" className="btn-gold mt-5">Contacter le service économique</Link>
        </div>
      </section>
    </>
  );
}
