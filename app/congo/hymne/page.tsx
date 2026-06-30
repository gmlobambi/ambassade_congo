import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FlagCongo } from "@/components/FlagCongo";

export const metadata: Metadata = {
  title: "Hymne national & drapeau",
  description:
    "« La Congolaise », hymne national de la République du Congo, ses paroles, son audio et le drapeau national.",
};

const COUPLETS = [
  [
    "En ce jour, le soleil se lève",
    "Et notre Congo resplendit.",
    "Une longue nuit s'achève,",
    "Un grand bonheur a surgi.",
    "Chantons tous avec ivresse",
    "Le chant de la liberté.",
  ],
  [
    "Des forêts jusqu'à la savane,",
    "Des savanes jusqu'à la mer,",
    "Un seul peuple, une seule âme,",
    "Un seul cœur, ardent et fier,",
    "Luttons tous, tant que nous sommes,",
    "Pour notre vieux pays noir.",
  ],
  [
    "Et s'il nous faut mourir, en somme,",
    "Qu'importe puisque nos enfants,",
    "Partout pourront dire comme",
    "On triomphe en combattant,",
    "Et dans le moindre village",
    "Chantons sous nos trois couleurs.",
  ],
];

const REFRAIN = [
  "Congolais, debout fièrement partout,",
  "Proclamons l'union de notre nation,",
  "Oublions ce qui nous divise,",
  "Soyons plus unis que jamais.",
  "Vivons pour notre devise :",
  "Unité, Travail, Progrès.",
];

export default function HymnePage() {
  return (
    <>
      <PageHeader
        eyebrow="République du Congo"
        title="Hymne national & drapeau"
        subtitle="« La Congolaise », adoptée en 1959, abandonnée en 1969 puis rétablie en 1991."
        breadcrumb={[{ label: "Congo" }, { label: "Hymne & drapeau" }]}
      />

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Drapeau + audio */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden">
            <FlagCongo className="aspect-[3/2] w-full" />
            <div className="p-5">
              <h2 className="font-display text-lg font-bold">Le drapeau national</h2>
              <p className="mt-2 text-justify text-sm text-ink/70">
                Adopté à l'indépendance, le drapeau associe le vert, le jaune et le rouge —
                couleurs panafricaines — disposés en bande diagonale.
              </p>
            </div>
          </div>

          <div className="card mt-5 p-5">
            <h2 className="font-display text-lg font-bold">Écouter l'hymne</h2>
            <p className="mt-1 text-sm text-ink/60">« La Congolaise » (version instrumentale)</p>
            <audio controls preload="none" className="mt-4 w-full">
              <source src="/audio/la-congolaise.mp3" type="audio/mpeg" />
              Votre navigateur ne prend pas en charge la lecture audio.
            </audio>
          </div>

          <div className="card mt-5 p-5 text-sm text-ink/70">
            <p><strong>Paroles :</strong> Jacques Tondra & Georges Kibanghi (1959)</p>
            <p className="mt-1"><strong>Musique :</strong> Jean Royer & Joseph Spadilière (1959)</p>
          </div>
        </aside>

        {/* Paroles */}
        <div>
          <h2 className="font-display text-2xl font-bold">Paroles</h2>
          <div className="mt-6 space-y-8">
            {COUPLETS.map((couplet, i) => (
              <div key={i}>
                <div className="space-y-1 text-ink/85">
                  {couplet.map((ligne, j) => <p key={j}>{ligne}</p>)}
                </div>
                <div className="mt-4 rounded-2xl border-l-4 border-congo-gold bg-cream-deep p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-congo-green">Refrain</p>
                  <div className="mt-2 space-y-1 font-medium text-ink/85">
                    {REFRAIN.map((ligne, k) => <p key={k}>{ligne}</p>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
