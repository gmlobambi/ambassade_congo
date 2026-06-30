import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { getEvenement } from "@/lib/data";
import { formatDateTime } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = await getEvenement(slug);
  if (!e) return { title: "Événement introuvable" };
  return { title: e.titre, description: e.description ?? undefined };
}

export default async function EvenementPage({ params }: Props) {
  const { slug } = await params;
  const e = await getEvenement(slug);
  if (!e) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Agenda"
        title={e.titre}
        breadcrumb={[{ label: "Événements", href: "/evenements" }, { label: e.titre }]}
      />

      <article className="container-page max-w-3xl py-14">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card p-5">
            <p className="eyebrow">Date</p>
            <p className="mt-2 font-display text-lg font-bold">{formatDateTime(e.date_debut)}</p>
            {e.date_fin && <p className="text-sm text-ink/60">Fin : {formatDateTime(e.date_fin)}</p>}
          </div>
          <div className="card p-5">
            <p className="eyebrow">Lieu</p>
            <p className="mt-2 font-display text-lg font-bold">{e.lieu ?? "À préciser"}</p>
          </div>
        </div>

        {e.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={e.image_url} alt={e.titre} className="mt-8 w-full rounded-2xl object-cover" />
        )}
        {e.description && <p className="prose-congo mt-8">{e.description}</p>}

        <div className="mt-10 flex flex-wrap gap-3 border-t border-sand pt-6">
          <Link href="/evenements" className="btn-outline">← Tout l'agenda</Link>
          <Link href="/contact" className="btn-primary">Demander une invitation</Link>
        </div>
      </article>
    </>
  );
}
