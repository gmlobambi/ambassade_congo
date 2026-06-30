import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Actualite } from "@/lib/types";

export function NewsCard({ a }: { a: Actualite }) {
  return (
    <Link
      href={`/actualites/${a.slug}`}
      className="card group flex flex-col overflow-hidden transition hover:shadow-[var(--shadow-lift)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-cream-deep">
        {a.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.image_url} alt={a.titre} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-congo-green-deep to-congo-green">
            <span className="font-display text-2xl font-bold text-white/90">Congo · Maroc</span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-congo-green">
          {a.categorie}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-ink/50">{formatDate(a.published_at)}</p>
        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-ink group-hover:text-congo-green">
          {a.titre}
        </h3>
        {a.extrait && <p className="mt-2 line-clamp-3 text-sm text-ink/65">{a.extrait}</p>}
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-congo-green">
          Lire la suite
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
