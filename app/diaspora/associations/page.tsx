import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Associations de la diaspora",
  description: "Les associations de la communauté congolaise au Maroc.",
};

export default function AssociationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Diaspora"
        title="Associations de la diaspora"
        subtitle="Le tissu associatif congolais au Maroc, partenaire de l'ambassade."
        breadcrumb={[{ label: "Diaspora" }, { label: "Associations" }]}
      />
      <section className="container-page py-14">
        <div className="prose-congo max-w-3xl text-lg">
          <p>
            Les associations de la diaspora congolaise jouent un rôle essentiel dans la solidarité,
            l'accueil des nouveaux arrivants, la vie culturelle et le maintien des liens avec le pays.
            L'ambassade travaille en étroite collaboration avec elles.
          </p>
          <p>
            Votre association souhaite être référencée et collaborer avec l'ambassade ? Inscrivez-la
            à l'annuaire de la diaspora ou contactez le service culturel.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/diaspora/annuaire" className="btn-primary">Inscrire une association</Link>
          <Link href="/contact" className="btn-outline">Contacter le service culturel</Link>
        </div>
      </section>
    </>
  );
}
