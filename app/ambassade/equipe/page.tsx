import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { getAmbassadeur } from "@/lib/data";

export const metadata: Metadata = {
  title: "L'équipe consulaire",
  description: "L'équipe de la chancellerie et de la section consulaire de l'ambassade.",
};

type Membre = { role: string; desc: string; nom?: string; photo?: string | null };

export default async function EquipePage() {
  const amb = await getAmbassadeur();

  const equipe: Membre[] = [
    {
      role: "Ambassadeur",
      nom: amb.nom,
      desc: "Chef de mission diplomatique, représentant officiel du Chef de l'État.",
      photo: amb.photo_url ?? "/images/ambassadeur.webp",
    },
    {
      role: "Ministre Conseiller",
      nom: "Hypolite OKAMBA",
      desc: "Adjoint de l'Ambassadeur, en charge des affaires politiques et de la coordination.",
      photo: "/images/ministre_conseiller.webp",
    },
    { role: "Premier Conseiller", desc: "Coordination de la chancellerie et des affaires politiques." },
    { role: "Consul", desc: "Direction de la section consulaire et de l'état civil." },
    { role: "Chef de chancellerie", desc: "Gestion administrative et protocole." },
    { role: "Attaché consulaire", desc: "Accueil, enregistrement et traitement des dossiers." },
    { role: "Service culturel", desc: "Promotion culturelle et relations avec la diaspora." },
  ];

  return (
    <>
      <PageHeader
        eyebrow="L'ambassade"
        title="L'équipe consulaire"
        subtitle="Une équipe au service de la communauté congolaise et des partenaires marocains."
        breadcrumb={[{ label: "Ambassade" }, { label: "Équipe" }]}
      />
      <section className="container-page py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipe.map((m, i) => (
            <Reveal key={m.role} delay={i * 70}>
              <div className="card group h-full overflow-hidden border-l-4 border-l-congo-green transition duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
                <div className="aspect-square overflow-hidden bg-cream-deep">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.photo}
                      alt={m.nom ?? m.role}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-congo-green/5">
                      <div className="h-20 w-20 bg-[url(/images/armoiries-congo.jpg)] bg-contain bg-center bg-no-repeat opacity-80 transition duration-500 group-hover:scale-105" />
                    </div>
                  )}
                </div>
                <div className="p-5 text-center">
                  {m.nom ? (
                    <>
                      <p className="font-display text-lg font-bold">{m.nom}</p>
                      <p className="text-sm font-semibold text-congo-green">{m.role}</p>
                    </>
                  ) : (
                    <h2 className="font-display text-lg font-bold">{m.role}</h2>
                  )}
                  <p className="mt-1.5 text-sm text-ink/55">{m.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
