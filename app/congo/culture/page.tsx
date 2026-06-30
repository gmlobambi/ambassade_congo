import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Culture & patrimoine du Congo",
  description: "Culture, patrimoine et tourisme de la République du Congo.",
};

const THEMES = [
  { titre: "Musique & danse", desc: "La rumba congolaise, inscrite au patrimoine de l'UNESCO, rayonne sur tout le continent." },
  { titre: "Arts & artisanat", desc: "Sculpture, masques et savoir-faire traditionnels d'une grande richesse." },
  { titre: "Nature & parcs", desc: "Le parc national d'Odzala-Kokoua et les réserves abritent une biodiversité exceptionnelle." },
  { titre: "Patrimoine fluvial", desc: "Le fleuve Congo et les rapides du Djoué, emblèmes du pays." },
];

export default function CongoCulture() {
  return (
    <>
      <PageHeader
        eyebrow="République du Congo"
        title="Culture & patrimoine"
        subtitle="Un patrimoine culturel et naturel d'une grande diversité."
        breadcrumb={[{ label: "Congo" }, { label: "Culture" }]}
      />
      <section className="container-page py-14">
        <div className="grid gap-5 sm:grid-cols-2">
          {THEMES.map((t) => (
            <div key={t.titre} className="card overflow-hidden">
              <div className="tricolor-bar h-1.5" />
              <div className="p-6">
                <h2 className="font-display text-lg font-bold">{t.titre}</h2>
                <p className="mt-2 text-sm text-ink/70">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
