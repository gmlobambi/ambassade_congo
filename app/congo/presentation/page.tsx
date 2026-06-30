import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Présentation de la République du Congo",
  description:
    "Géographie, histoire, population, économie et culture de la République du Congo (Congo-Brazzaville).",
};

const REPERES = [
  { k: "Capitale politique", v: "Brazzaville" },
  { k: "Capitale économique", v: "Pointe-Noire" },
  { k: "Superficie", v: "342 000 km²" },
  { k: "Population", v: "≈ 6,3 millions (2024)" },
  { k: "Langue officielle", v: "Français" },
  { k: "Langues nationales", v: "Lingala, Monokutuba" },
  { k: "Monnaie", v: "Franc CFA (XAF)" },
  { k: "Indépendance", v: "15 août 1960" },
  { k: "Fête nationale", v: "15 août" },
  { k: "Devise", v: "Unité · Travail · Progrès" },
];

const SECTIONS = [
  {
    titre: "Géographie",
    contenu:
      "Située en Afrique centrale et traversée par l'équateur, la République du Congo s'étend sur 342 000 km². Elle est bordée à l'ouest par l'océan Atlantique et partage ses frontières avec le Gabon, le Cameroun, la République centrafricaine, la République démocratique du Congo et l'enclave angolaise du Cabinda. Plus de la moitié du territoire est couverte par la forêt équatoriale, faisant du pays un acteur majeur de la préservation du bassin du Congo, second poumon vert de la planète. Le fleuve Congo, deuxième au monde par son débit, structure le territoire.",
  },
  {
    titre: "Histoire",
    contenu:
      "Ancien territoire de l'Afrique-Équatoriale française, le Congo accède à l'indépendance le 15 août 1960. Brazzaville, fondée en 1880, fut la capitale de la France Libre durant la Seconde Guerre mondiale. La République du Congo célèbre chaque 15 août sa fête nationale. Le pays est aujourd'hui dirigé par le Président Denis Sassou-Nguesso, Chef de l'État.",
  },
  {
    titre: "Population & société",
    contenu:
      "Le Congo compte environ 6,3 millions d'habitants (2024), dont près de 58 % vivent en zone urbaine, principalement à Brazzaville et à Pointe-Noire. Le français est la langue officielle, aux côtés des langues nationales que sont le lingala et le monokutuba (kituba). Les principales villes sont Brazzaville, Pointe-Noire, Dolisie, Nkayi et Ouesso.",
  },
  {
    titre: "Économie",
    contenu:
      "L'économie congolaise repose en grande partie sur les hydrocarbures : le Congo est le premier producteur de pétrole de la zone CEMAC. Le pays dispose également d'importantes ressources forestières et minières, et développe l'agriculture, l'agro-industrie et les infrastructures pour diversifier son économie. La monnaie est le Franc CFA (XAF), arrimé à l'euro.",
  },
  {
    titre: "Culture & patrimoine",
    contenu:
      "Le Congo possède un riche patrimoine culturel : la rumba congolaise, inscrite au patrimoine immatériel de l'UNESCO, rayonne sur tout le continent. Sculpture, masques, littérature et arts vivants témoignent d'une grande vitalité créative. Le patrimoine naturel — parc national d'Odzala-Kokoua, réserves et fleuve Congo — constitue un atout pour l'écotourisme.",
  },
];

export default function CongoPresentation() {
  return (
    <>
      <PageHeader
        eyebrow="République du Congo"
        title="Présentation du Congo"
        subtitle="Un pays d'Afrique centrale, au cœur du bassin du Congo, riche de son histoire, de sa nature et de sa culture."
        breadcrumb={[{ label: "Congo" }, { label: "Présentation" }]}
      />

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_0.6fr]">
        {/* Contenu : Repères puis sections enrichies */}
        <div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Repères</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {REPERES.map((r) => (
                <div key={r.k} className="flex justify-between gap-3 border-b border-sand py-1.5 last:border-0">
                  <dt className="text-sm text-ink/55">{r.k}</dt>
                  <dd className="text-right text-sm font-medium">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 space-y-8">
            {SECTIONS.map((s) => (
              <div key={s.titre}>
                <h2 className="font-display text-2xl font-bold text-congo-green">{s.titre}</h2>
                <p className="prose-congo mt-3">{s.contenu}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Carte du Congo */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden p-4">
            <h2 className="font-display text-lg font-bold">Carte de la République du Congo</h2>
            <p className="mt-1 text-sm text-ink/55">Départements et pays limitrophes</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/carte_cg.webp"
              alt="Carte administrative de la République du Congo avec ses départements"
              className="mt-4 w-full rounded-xl"
            />
          </div>
          <div className="tricolor-bar mt-3 h-1.5 rounded-full" />
        </aside>
      </section>
    </>
  );
}
