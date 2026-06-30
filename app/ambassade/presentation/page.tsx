import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Présentation de l'ambassade",
  description: "Missions et rôle de l'Ambassade de la République du Congo au Royaume du Maroc.",
};

const MISSIONS = [
  { titre: "Protection des ressortissants", desc: "Assister et protéger les citoyens congolais résidant ou de passage au Maroc." },
  { titre: "Services consulaires", desc: "Délivrer passeports, visas, actes d'état civil, légalisations et procurations." },
  { titre: "Coopération bilatérale", desc: "Renforcer les relations d'amitié et de coopération entre le Congo et le Maroc." },
  { titre: "Rayonnement culturel", desc: "Promouvoir la culture, le patrimoine et les opportunités du Congo." },
];

export default function PresentationPage() {
  return (
    <>
      <PageHeader
        eyebrow="L'ambassade"
        title="Présentation de l'ambassade"
        subtitle="L'Ambassade de la République du Congo auprès du Royaume du Maroc représente le Congo et accompagne sa diaspora."
        breadcrumb={[{ label: "Ambassade" }, { label: "Présentation" }]}
      />

      <section className="container-page py-14">
        <div className="prose-congo max-w-3xl text-lg">
          <p>
            L'Ambassade de la République du Congo (Congo-Brazzaville) auprès du Royaume du Maroc,
            établie à Rabat, est la représentation officielle de l'État congolais au Maroc. Elle
            œuvre au service de la communauté congolaise et au renforcement des liens fraternels
            unissant les deux nations.
          </p>
          <p>
            Sous l'autorité de Son Excellence l'Ambassadeur, les services de la chancellerie et
            de la section consulaire assurent l'accueil, l'information et l'accompagnement des
            ressortissants congolais ainsi que des partenaires marocains.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {MISSIONS.map((m) => (
            <div key={m.titre} className="card p-6">
              <h2 className="font-display text-lg font-bold text-congo-green">{m.titre}</h2>
              <p className="mt-2 text-sm text-ink/70">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
