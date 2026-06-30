import Link from "next/link";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";
import { NewsForm } from "@/components/admin/NewsForm";

export default async function AdminActualites() {
  const supabase = await createClient();
  const { data } = await supabase.from("actualites").select("*").order("created_at", { ascending: false });
  const rows = data ?? [];

  async function togglePublish(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const published = formData.get("published") === "true";
    const sb = await createClient();
    await sb.from("actualites").update({
      published: !published,
      published_at: !published ? new Date().toISOString() : null,
    }).eq("id", id);
    revalidatePath("/admin/actualites");
    revalidatePath("/actualites");
  }

  async function supprimer(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    const sb = await createClient();
    await sb.from("actualites").delete().eq("id", id);
    revalidatePath("/admin/actualites");
    revalidatePath("/actualites");
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Actualités</h1>
      <p className="mt-1 text-sm text-ink/60">Créer, publier et gérer les communiqués (photos, galerie et vidéos YouTube).</p>

      <div className="mt-6">
        <NewsForm />
      </div>

      <div className="mt-6 space-y-3">
        {rows.map((a) => (
          <div key={a.id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-3">
              {a.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.image_url} alt="" className="h-12 w-16 rounded-lg object-cover" />
              )}
              <div>
                <h3 className="font-display text-lg font-bold">{a.titre}</h3>
                <p className="text-xs text-ink/50">
                  {a.categorie} · {a.published ? `publié le ${formatDate(a.published_at)}` : "brouillon"}
                  {a.images?.length ? ` · ${a.images.length} photo(s)` : ""}
                  {a.videos?.length ? ` · ${a.videos.length} vidéo(s)` : ""}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${a.published ? "bg-congo-green/15 text-congo-green" : "bg-ink/10 text-ink/55"}`}>
                {a.published ? "Publié" : "Brouillon"}
              </span>
              {a.published && (
                <Link href={`/actualites/${a.slug}`} target="_blank" className="btn-outline px-3 py-1.5 text-xs">Voir</Link>
              )}
              <form action={togglePublish}>
                <input type="hidden" name="id" value={a.id} />
                <input type="hidden" name="published" value={String(a.published)} />
                <button className="btn-outline px-3 py-1.5 text-xs">{a.published ? "Dépublier" : "Publier"}</button>
              </form>
              <form action={supprimer}>
                <input type="hidden" name="id" value={a.id} />
                <button className="btn-red px-3 py-1.5 text-xs">Supprimer</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
