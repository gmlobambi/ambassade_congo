import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/icons";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Formulaires à télécharger",
  description: "Formulaires consulaires officiels à télécharger et à remplir.",
};

export default function FormulairesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services consulaires"
        title="Formulaires à télécharger"
        subtitle="Téléchargez, imprimez et remplissez les formulaires officiels avant de déposer votre dossier en ligne ou au guichet."
        breadcrumb={[
          { label: "Services consulaires", href: "/consulaire/passeport" },
          { label: "Formulaires" },
        ]}
      />

      <section className="container-page py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.slug} className="card flex flex-col p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-congo-green/10 text-congo-green">
                <ServiceIcon name={s.icon} />
              </span>
              <h2 className="mt-3 font-display text-lg font-bold">Formulaire — {s.titre}</h2>
              <p className="mt-1 flex-1 text-sm text-ink/60">{s.resume}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-cream-deep px-2.5 py-1 text-xs font-medium text-ink/60">PDF</span>
                <Link href={`/consulaire/${s.slug}`} className="text-sm font-semibold text-congo-green hover:underline">
                  Voir le service →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-sand bg-cream-deep p-6 text-sm text-ink/70">
          <p>
            <strong>Note :</strong> les fichiers PDF officiels sont mis à disposition par le service
            consulaire et hébergés de façon sécurisée. Si un formulaire n'est pas encore disponible
            en ligne, contactez l'ambassade qui vous le transmettra.
          </p>
          <Link href="/contact" className="btn-outline mt-4">Demander un formulaire</Link>
        </div>
      </section>
    </>
  );
}
