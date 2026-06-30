import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { getService } from "@/lib/services";
import { getBank } from "@/lib/data";

export function serviceMetadata(slug: string): Metadata {
  const s = getService(slug);
  if (!s) return {};
  return { title: s.titre, description: s.resume };
}

export async function ServicePage({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) notFound();
  const bank = await getBank();

  return (
    <>
      <PageHeader
        eyebrow={service.categorie}
        title={service.titre}
        subtitle={service.intro}
        breadcrumb={[
          { label: "Services consulaires", href: "/consulaire/passeport" },
          { label: service.titre },
        ]}
      />

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-10">
          {/* Pièces requises */}
          <div>
            <h2 className="font-display text-2xl font-bold">Conditions et pièces requises</h2>
            <ul className="mt-5 space-y-3">
              {service.pieces.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-xl border border-sand bg-white px-4 py-3 text-sm text-ink/80">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-congo-green/10 text-congo-green">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Délai & frais */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card p-5">
              <p className="eyebrow">Délai de traitement</p>
              <p className="mt-2 font-display text-lg font-bold text-ink">{service.delai}</p>
            </div>
            <div className="card p-5">
              <p className="eyebrow">Frais consulaires</p>
              <p className="mt-2 font-display text-lg font-bold text-ink">{service.frais}</p>
            </div>
          </div>

          {/* Paiement : virement OU espèces */}
          <div className="rounded-2xl border border-congo-gold/40 bg-congo-gold/5 p-6">
            <h2 className="font-display text-xl font-bold">Modalités de paiement</h2>
            <p className="mt-2 text-sm text-ink/75">
              Le règlement des frais consulaires s'effectue, au choix, <strong>par virement bancaire</strong> sur
              le compte de l'ambassade ou <strong>en espèces directement au guichet de l'ambassade</strong>.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4">
                <p className="flex items-center gap-2 font-semibold text-congo-green">
                  <span>🏦</span> Virement bancaire
                </p>
                <dl className="mt-3 space-y-1.5 text-sm text-ink/75">
                  <div><dt className="inline font-medium text-ink/55">Titulaire : </dt><dd className="inline">{bank.titulaire}</dd></div>
                  <div><dt className="inline font-medium text-ink/55">Banque : </dt><dd className="inline">{bank.banque}</dd></div>
                  <div><dt className="inline font-medium text-ink/55">IBAN : </dt><dd className="inline font-mono text-xs">{bank.iban}</dd></div>
                  <div><dt className="inline font-medium text-ink/55">SWIFT : </dt><dd className="inline font-mono text-xs">{bank.swift}</dd></div>
                </dl>
                <p className="mt-3 text-xs text-ink/55">
                  Après virement, joignez la capture de confirmation lors du dépôt de votre dossier.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <p className="flex items-center gap-2 font-semibold text-congo-red">
                  <span>💵</span> Espèces à l'ambassade
                </p>
                <p className="mt-3 text-sm text-ink/75">
                  Réglez directement au guichet consulaire aux heures d'ouverture. Un reçu officiel
                  vous sera remis et fera office de preuve de paiement pour votre dossier.
                </p>
              </div>
            </div>
          </div>

          {/* Procédure */}
          <div>
            <h2 className="font-display text-2xl font-bold">Procédure</h2>
            <p className="mt-3 prose-congo">{service.procedure}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/dossiers/nouveau" className="btn-primary">Déposer un dossier en ligne</Link>
              <Link href="/consulaire/formulaires" className="btn-outline">Télécharger le formulaire</Link>
            </div>
          </div>
        </div>

        {/* Aside */}
        <aside className="space-y-6">
          <div className="card p-6">
            <h3 className="font-display text-lg font-bold">En résumé</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-ink/55">Catégorie</dt><dd className="text-right font-medium">{service.categorie}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink/55">Délai</dt><dd className="text-right font-medium">{service.delai}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink/55">Paiement</dt><dd className="text-right font-medium">Virement / espèces</dd></div>
            </dl>
          </div>
          <div className="card bg-congo-green-deep p-6 text-cream">
            <h3 className="font-display text-lg font-bold text-white">Une question ?</h3>
            <p className="mt-2 text-sm text-cream/75">
              Le service consulaire vous accompagne dans la constitution de votre dossier.
            </p>
            <Link href="/contact" className="btn-gold mt-4">Nous contacter</Link>
          </div>
          <div className="card p-6">
            <h3 className="font-display text-lg font-bold">Suivi de dossier</h3>
            <p className="mt-2 text-sm text-ink/70">Déjà déposé ? Suivez l'avancement avec votre numéro.</p>
            <Link href="/dossiers/suivi" className="btn-outline mt-4">Suivre mon dossier</Link>
          </div>
        </aside>
      </section>
    </>
  );
}
