import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getAmbassadeur } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mot de l'Ambassadeur",
  description: "Message de Son Excellence l'Ambassadeur de la République du Congo au Maroc.",
};

export default async function AmbassadeurPage() {
  const amb = await getAmbassadeur();
  const paragraphes = (amb.message || amb.extrait).split("\n").filter((p) => p.trim() !== "");

  return (
    <>
      <PageHeader
        eyebrow="L'ambassade"
        title="Mot de l'Ambassadeur"
        breadcrumb={[{ label: "Ambassade" }, { label: "Mot de l'Ambassadeur" }]}
      />

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-congo-green-deep shadow-[var(--shadow-lift)]">
            {amb.photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={amb.photo_url} alt={amb.nom} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-8">
                <div className="h-40 w-40 bg-[url(/images/armoiries-congo.jpg)] bg-contain bg-center bg-no-repeat opacity-90" />
              </div>
            )}
          </div>
          <p className="mt-4 font-display text-lg font-bold">{amb.nom}</p>
          <p className="text-sm text-ink/60">{amb.titre}</p>
        </div>

        <div>
          <div className="prose-congo text-lg">
            {paragraphes.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <p className="mt-8 font-display text-xl font-semibold text-congo-green">{amb.nom}</p>
          <div className="mt-8 flex flex-wrap gap-3 border-t border-sand pt-6">
            <Link href="/contact" className="btn-primary">Contacter le cabinet</Link>
            <Link href="/ambassade/presentation" className="btn-outline">Présentation de l'ambassade</Link>
          </div>
        </div>
      </section>
    </>
  );
}
