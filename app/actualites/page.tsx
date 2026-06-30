import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { NewsCard } from "@/components/NewsCard";
import { getActualites } from "@/lib/data";

export const metadata: Metadata = {
  title: "Actualités",
  description: "Communiqués officiels, événements et actualités de l'Ambassade du Congo au Maroc.",
};

export default async function ActualitesPage() {
  const actualites = await getActualites(50);

  return (
    <>
      <PageHeader
        eyebrow="Communication officielle"
        title="Actualités & communiqués"
        subtitle="Retrouvez les communiqués officiels, les événements et les informations de l'ambassade."
        breadcrumb={[{ label: "Actualités" }]}
      />

      <section className="container-page py-14">
        {actualites.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {actualites.map((a) => <NewsCard key={a.id} a={a} />)}
          </div>
        ) : (
          <div className="card p-10 text-center text-ink/55">
            Aucune actualité publiée pour le moment.
          </div>
        )}
      </section>
    </>
  );
}
