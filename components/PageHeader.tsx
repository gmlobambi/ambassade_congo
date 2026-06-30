import Link from "next/link";

type Crumb = { label: string; href?: string };

/** En-tête institutionnel pour les pages internes. */
export function PageHeader({
  title,
  subtitle,
  eyebrow,
  breadcrumb = [],
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  breadcrumb?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-congo-green-deep text-cream">
      {/* Filigrane armoiries */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 opacity-[0.07]"
        style={{
          backgroundImage: "url(/images/armoiries-congo.jpg)",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
        aria-hidden
      />
      <div className="container-page relative py-12 sm:py-16">
        {breadcrumb.length > 0 && (
          <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-cream/60">
            <Link href="/" className="hover:text-congo-gold">Accueil</Link>
            {breadcrumb.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <span>/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-congo-gold">{c.label}</Link>
                ) : (
                  <span className="text-cream/85">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-congo-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-cream/75">{subtitle}</p>
        )}
      </div>
      <div className="tricolor-bar h-1 w-full" />
    </section>
  );
}
