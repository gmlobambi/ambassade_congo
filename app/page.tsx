import Link from "next/link";
import { EnregistrementForm } from "@/components/EnregistrementForm";
import { NewsCard } from "@/components/NewsCard";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/icons";
import { getActualites, getAmbassadeur, getEvenements } from "@/lib/data";
import { formatDateBadge } from "@/lib/format";

const SERVICES_RAPIDES = [
  { titre: "Passeport", icon: "passport", href: "/consulaire/passeport", desc: "Demande et renouvellement" },
  { titre: "Visa", icon: "visa", href: "/consulaire/visa/tourisme", desc: "Tourisme, affaires, transit" },
  { titre: "État civil", icon: "etat-civil", href: "/consulaire/etat-civil/acte-naissance", desc: "Naissance, mariage, décès" },
  { titre: "Légalisation", icon: "legalisation", href: "/consulaire/legalisation", desc: "Authentification de documents" },
  { titre: "Procuration", icon: "procuration", href: "/consulaire/procuration", desc: "Actes notariés consulaires" },
  { titre: "Formulaires", icon: "formulaires", href: "/consulaire/formulaires", desc: "Téléchargements PDF" },
];

const SECTEURS = [
  { titre: "Agriculture", img: "/images/secteur-agriculture.jpg", desc: "Terres fertiles et agro-industrie" },
  { titre: "Forêt & bois", img: "/images/secteur-foret.jpg", desc: "Filière bois durable" },
  { titre: "Énergie", img: "/images/secteur-energie.jpg", desc: "Hydrocarbures & renouvelables" },
  { titre: "Infrastructures", img: "/images/secteur-infrastructure.jpg", desc: "Réseaux & corridors logistiques" },
];

const LIENS_UTILES = [
  { titre: "Présidence de la République du Congo", href: "https://www.presidence.cg" },
  { titre: "Gouvernement du Congo", href: "https://www.gouvernement.cg" },
  { titre: "Ministère des Affaires étrangères", href: "#" },
  { titre: "Royaume du Maroc — Portail national", href: "https://www.maroc.ma" },
];

export default async function Home() {
  const [actualites, evenements, ambassadeur] = await Promise.all([
    getActualites(3),
    getEvenements(2),
    getAmbassadeur(),
  ]);

  return (
    <>
      {/* HERO — images du Congo en arrière-plan (diaporama) */}
      <section className="relative isolate overflow-hidden text-cream">
        {/* image de base (visible si animations réduites) */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/gal1.webp)" }}
          aria-hidden
        />
        {/* diaporama en fondu */}
        <div className="absolute inset-0" aria-hidden>
          <div className="hero-slide" style={{ backgroundImage: "url(/images/gal1.webp)" }} />
          <div className="hero-slide" style={{ backgroundImage: "url(/images/gal2.webp)" }} />
          <div className="hero-slide" style={{ backgroundImage: "url(/images/gal3.webp)" }} />
          <div className="hero-slide" style={{ backgroundImage: "url(/images/gal4.webp)" }} />
        </div>
        {/* voile vert pour lisibilité */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(2,61,30,0.92) 0%, rgba(2,77,37,0.78) 45%, rgba(2,61,30,0.55) 100%)",
          }}
          aria-hidden
        />
        <div className="container-page relative z-10 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              Bienvenue à l'Ambassade du Congo au Maroc
            </h1>
            <p className="mt-6 max-w-xl text-lg text-cream/85 sm:text-xl">
              Au service de la communauté congolaise et des amis du Congo au Maroc.
              Enregistrez-vous, accédez aux services consulaires et suivez vos démarches en ligne.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/enregistrement" className="btn-gold">S'enregistrer</Link>
              <Link href="/contact" className="btn-ghost">Prendre rendez-vous</Link>
              <Link href="/consulaire/formulaires" className="btn-ghost">Formulaires</Link>
            </div>
          </div>
        </div>
        <div className="tricolor-bar relative z-10 h-1.5 w-full" />
      </section>

      {/* SERVICES RAPIDES + FORMULAIRE D'ENREGISTREMENT */}
      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Accès rapide */}
          <div>
            <p className="eyebrow">Services consulaires</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Accès rapide</h2>
            <p className="mt-2 max-w-md text-ink/60">
              Toutes vos démarches consulaires, accessibles en quelques clics.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {SERVICES_RAPIDES.map((s, i) => (
                <Reveal key={s.titre} delay={i * 50}>
                  <Link href={s.href} className="card group flex h-full items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-congo-green/10 text-congo-green transition group-hover:bg-congo-green group-hover:text-white">
                      <ServiceIcon name={s.icon} className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-bold group-hover:text-congo-green">{s.titre}</span>
                      <span className="mt-0.5 block text-sm text-ink/60">{s.desc}</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Formulaire d'enregistrement (descendu ici) */}
          <div id="enregistrement" className="lg:pt-2">
            <div className="rounded-3xl bg-cream-deep p-1.5 shadow-[var(--shadow-card)]">
              <div className="rounded-[1.35rem] bg-white p-6 sm:p-7">
                <p className="eyebrow">Démarche en ligne</p>
                <h2 className="mt-2 font-display text-2xl font-bold">Enregistrement consulaire</h2>
                <p className="mt-1 text-sm text-ink/60">
                  Tout ressortissant congolais arrivant au Maroc est invité à se signaler auprès de l'ambassade.
                </p>
                <div className="mt-5">
                  <EnregistrementForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INVESTIR AU CONGO */}
      <section className="relative overflow-hidden bg-congo-green-deep py-16 text-cream">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-congo-gold">Opportunités</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Investir au Congo</h2>
              <p className="mt-4 text-cream/80">
                Au cœur de l'Afrique centrale, la République du Congo offre un cadre incitatif et des
                secteurs porteurs : agriculture, forêt et bois, énergie, infrastructures, numérique et
                tourisme. L'ambassade accompagne les investisseurs marocains dans leurs projets.
              </p>
            </div>
            <Link href="/congo/investir" className="btn-gold">Découvrir les opportunités</Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECTEURS.map((s, i) => (
              <Reveal key={s.titre} delay={i * 60}>
                <Link href="/congo/investir" className="group relative block aspect-[4/5] overflow-hidden rounded-2xl">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${s.img})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-congo-green-deep via-congo-green-deep/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-display text-lg font-bold text-white">{s.titre}</h3>
                    <p className="text-sm text-cream/80">{s.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MOT DE L'AMBASSADEUR */}
      <section className="bg-cream-deep py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-congo-green-deep shadow-[var(--shadow-lift)]">
              {ambassadeur.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ambassadeur.photo_url} alt={ambassadeur.nom} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8">
                  <div className="h-40 w-40 bg-[url(/images/armoiries-congo.jpg)] bg-contain bg-center bg-no-repeat opacity-90" />
                </div>
              )}
            </div>
            <div className="tricolor-bar absolute -bottom-3 left-6 right-6 h-2 rounded-full" />
          </div>
          <div>
            <p className="eyebrow">Mot de l'Ambassadeur</p>
            <blockquote className="mt-4 font-display text-2xl font-medium leading-snug text-ink">
              « {ambassadeur.extrait} »
            </blockquote>
            <p className="mt-6 font-semibold text-ink">{ambassadeur.nom}</p>
            <p className="text-sm text-ink/60">{ambassadeur.titre}</p>
            <Link href="/ambassade/ambassadeur" className="btn-primary mt-6">
              Lire le message complet
            </Link>
          </div>
        </div>
      </section>

      {/* ACTUALITES */}
      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Communication officielle</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Dernières actualités</h2>
          </div>
          <Link href="/actualites" className="btn-outline">Toutes les actualités</Link>
        </div>
        {actualites.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {actualites.map((a) => <NewsCard key={a.id} a={a} />)}
          </div>
        ) : (
          <p className="mt-8 text-ink/55">Aucune actualité publiée pour le moment.</p>
        )}
      </section>

      {/* EVENEMENTS + LIENS UTILES */}
      <section className="bg-cream-deep py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Agenda</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Événements à venir</h2>
            <div className="mt-6 space-y-4">
              {evenements.length > 0 ? (
                evenements.map((e) => {
                  const b = formatDateBadge(e.date_debut);
                  return (
                    <Link key={e.id} href={`/evenements/${e.slug}`} className="card flex items-center gap-5 p-5 transition hover:shadow-[var(--shadow-lift)]">
                      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-congo-red text-white">
                        <span className="font-display text-xl font-bold leading-none">{b.jour}</span>
                        <span className="text-[11px] uppercase">{b.mois}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold">{e.titre}</h3>
                        {e.lieu && <p className="text-sm text-ink/60">{e.lieu}</p>}
                      </div>
                    </Link>
                  );
                })
              ) : (
                <p className="text-ink/55">Aucun événement programmé.</p>
              )}
            </div>
            <Link href="/evenements" className="btn-outline mt-6">Voir l'agenda complet</Link>
          </div>

          <div>
            <p className="eyebrow">Ressources</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Liens utiles</h2>
            <ul className="mt-6 space-y-3">
              {LIENS_UTILES.map((l) => (
                <li key={l.titre}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="card flex items-center justify-between gap-3 p-4 transition hover:border-congo-green">
                    <span className="font-medium text-ink">{l.titre}</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-congo-green">
                      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
