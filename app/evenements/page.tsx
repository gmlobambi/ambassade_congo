import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getEvenements } from "@/lib/data";
import { formatDateBadge, formatDateTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Agenda & événements",
  description: "Agenda consulaire et culturel de l'Ambassade du Congo au Maroc.",
};

export default async function EvenementsPage() {
  const evenements = await getEvenements(50);

  return (
    <>
      <PageHeader
        eyebrow="Agenda"
        title="Événements à venir"
        subtitle="Réceptions officielles, journées consulaires mobiles et rendez-vous culturels."
        breadcrumb={[{ label: "Événements" }]}
      />

      <section className="container-page py-14">
        {evenements.length > 0 ? (
          <div className="space-y-4">
            {evenements.map((e) => {
              const b = formatDateBadge(e.date_debut);
              return (
                <Link key={e.id} href={`/evenements/${e.slug}`} className="card flex flex-col gap-4 p-5 transition hover:shadow-[var(--shadow-lift)] sm:flex-row sm:items-center">
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-congo-red text-white">
                    <span className="font-display text-2xl font-bold leading-none">{b.jour}</span>
                    <span className="text-xs uppercase">{b.mois}</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-xl font-bold">{e.titre}</h2>
                    <p className="mt-1 text-sm text-ink/60">{formatDateTime(e.date_debut)}{e.lieu ? ` · ${e.lieu}` : ""}</p>
                    {e.description && <p className="mt-2 line-clamp-2 text-sm text-ink/65">{e.description}</p>}
                  </div>
                  <span className="text-sm font-semibold text-congo-green">Détails →</span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="card p-10 text-center text-ink/55">Aucun événement programmé pour le moment.</div>
        )}
      </section>
    </>
  );
}
