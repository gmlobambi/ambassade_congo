import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { getActualite } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { youtubeEmbedUrl } from "@/lib/youtube";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await getActualite(slug);
  if (!a) return { title: "Actualité introuvable" };
  return { title: a.titre, description: a.extrait ?? undefined };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = await getActualite(slug);
  if (!a) notFound();

  const paragraphes = a.contenu.split("\n").filter((p) => p.trim() !== "");

  return (
    <>
      <PageHeader
        eyebrow={a.categorie}
        title={a.titre}
        breadcrumb={[{ label: "Actualités", href: "/actualites" }, { label: a.titre }]}
      />

      <article className="container-page max-w-3xl py-14">
        <p className="text-sm text-ink/50">{formatDate(a.published_at)}</p>
        {a.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.image_url} alt={a.titre} className="mt-5 w-full rounded-2xl object-cover" />
        )}
        {a.extrait && (
          <p className="mt-6 font-display text-xl leading-snug text-ink/80">{a.extrait}</p>
        )}
        <div className="prose-congo mt-6">
          {paragraphes.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {/* Vidéos YouTube */}
        {a.videos?.length > 0 && (
          <div className="mt-10 space-y-6">
            {a.videos.map((v, i) => {
              const embed = youtubeEmbedUrl(v);
              if (!embed) return null;
              return (
                <div key={i} className="aspect-video overflow-hidden rounded-2xl bg-black shadow-[var(--shadow-card)]">
                  <iframe
                    src={embed}
                    title={`Vidéo ${i + 1}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Galerie de photos */}
        {a.images?.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display text-xl font-bold">Galerie</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {a.images.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <a key={i} href={src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl">
                  <img src={src} alt={`Photo ${i + 1}`} className="aspect-square w-full object-cover transition hover:scale-105" loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 border-t border-sand pt-6">
          <Link href="/actualites" className="btn-outline">← Toutes les actualités</Link>
        </div>
      </article>
    </>
  );
}
