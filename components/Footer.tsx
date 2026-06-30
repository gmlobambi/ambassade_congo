import Link from "next/link";
import { Armoiries } from "./Armoiries";
import { getContact, getHoraires } from "@/lib/data";

export async function Footer() {
  const [contact, horaires] = await Promise.all([getContact(), getHoraires()]);

  return (
    <footer className="mt-auto bg-congo-green-deep text-cream/85">
      <div className="tricolor-bar h-1 w-full" />
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Armoiries size={48} className="rounded bg-white/95 p-0.5" />
            <span className="font-display text-base font-bold text-white">
              Ambassade du Congo
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            Représentation officielle de la République du Congo (Congo-Brazzaville)
            auprès du Royaume du Maroc.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-congo-gold">
            Unité · Travail · Progrès
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Coordonnées
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            <li>{contact.adresse}</li>
            <li>{contact.ville}</li>
            <li>
              <a href={`tel:${contact.telephone.replace(/\s/g, "")}`} className="hover:text-congo-gold">
                {contact.telephone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-congo-gold">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Horaires
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            <li>Consulaire : {horaires.consulaire}</li>
            <li>Administratif : {horaires.administratif}</li>
            <li>{horaires.fermeture}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Liens rapides
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            <li><Link href="/enregistrement" className="hover:text-congo-gold">S'enregistrer</Link></li>
            <li><Link href="/consulaire/passeport" className="hover:text-congo-gold">Services consulaires</Link></li>
            <li><Link href="/dossiers/suivi" className="hover:text-congo-gold">Suivi de dossier</Link></li>
            <li><Link href="/actualites" className="hover:text-congo-gold">Actualités</Link></li>
            <li><Link href="/contact" className="hover:text-congo-gold">Contact</Link></li>
            <li><Link href="/admin" className="hover:text-congo-gold">Espace administration</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Ambassade de la République du Congo au Maroc. Tous droits réservés.</p>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-congo-gold" />
            <span>Services en ligne opérationnels</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
