"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toWebp } from "@/lib/image-client";
import { youtubeId } from "@/lib/youtube";

const CATEGORIES = ["Communiqué officiel", "Événement", "Alerte consulaire", "Congo", "Maroc-Congo"];

function slugify(s: string): string {
  const base = s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
  return `${base || "article"}-${Math.random().toString(36).slice(2, 6)}`;
}

export function NewsForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  async function uploadImage(supabase: ReturnType<typeof createClient>, file: File): Promise<string> {
    const blob = await toWebp(file);
    const path = `${crypto.randomUUID()}.webp`;
    const { error } = await supabase.storage
      .from("actualites-media")
      .upload(path, blob, { contentType: "image/webp" });
    if (error) throw error;
    return supabase.storage.from("actualites-media").getPublicUrl(path).data.publicUrl;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const titre = String(fd.get("titre") ?? "").trim();
    if (!titre) return;
    setStatus("loading");
    setError("");

    const supabase = createClient();
    try {
      // Couverture
      let image_url: string | null = null;
      const cover = fd.get("cover") as File | null;
      if (cover && cover.size > 0) {
        setProgress("Conversion et envoi de la couverture…");
        image_url = await uploadImage(supabase, cover);
      }

      // Galerie
      const gallery = (fd.getAll("gallery") as File[]).filter((f) => f && f.size > 0);
      const images: string[] = [];
      for (let i = 0; i < gallery.length; i++) {
        setProgress(`Envoi des photos (${i + 1}/${gallery.length})…`);
        images.push(await uploadImage(supabase, gallery[i]));
      }

      // Vidéos YouTube (on ne garde que les URLs valides)
      const videos = [String(fd.get("video1") ?? ""), String(fd.get("video2") ?? "")]
        .map((v) => v.trim())
        .filter((v) => youtubeId(v));

      const published = fd.get("published") === "on";
      setProgress("Enregistrement de l'article…");
      const { error: insErr } = await supabase.from("actualites").insert({
        titre,
        slug: slugify(titre),
        categorie: String(fd.get("categorie") ?? CATEGORIES[0]),
        extrait: String(fd.get("extrait") ?? "").trim() || null,
        contenu: String(fd.get("contenu") ?? "").trim(),
        image_url,
        images,
        videos,
        published,
        published_at: published ? new Date().toISOString() : null,
      });
      if (insErr) throw insErr;

      formRef.current?.reset();
      setStatus("idle");
      setProgress("");
      router.refresh();
    } catch {
      setStatus("error");
      setError("Échec de la publication. Vérifiez les fichiers et réessayez.");
      setProgress("");
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="card space-y-4 p-6">
      <h2 className="font-display text-lg font-bold">Nouvel article</h2>
      {error && <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="titre">Titre *</label>
          <input id="titre" name="titre" required className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="categorie">Catégorie</label>
          <select id="categorie" name="categorie" className="field-input" defaultValue={CATEGORIES[0]}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="extrait">Extrait</label>
        <input id="extrait" name="extrait" className="field-input" />
      </div>
      <div>
        <label className="field-label" htmlFor="contenu">Contenu</label>
        <textarea id="contenu" name="contenu" rows={5} className="field-input resize-y" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="cover">Photo de couverture</label>
          <input id="cover" name="cover" type="file" accept="image/*" className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="gallery">Photos supplémentaires (galerie)</label>
          <input id="gallery" name="gallery" type="file" accept="image/*" multiple className="field-input" />
        </div>
      </div>
      <p className="-mt-2 text-xs text-ink/50">Les images sont automatiquement converties en WebP (allègement) avant l'envoi.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="video1">Lien YouTube 1</label>
          <input id="video1" name="video1" className="field-input" placeholder="https://youtu.be/…" />
        </div>
        <div>
          <label className="field-label" htmlFor="video2">Lien YouTube 2</label>
          <input id="video2" name="video2" className="field-input" placeholder="https://youtu.be/…" />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-ink/75">
        <input type="checkbox" name="published" className="h-4 w-4 accent-congo-green" /> Publier immédiatement
      </label>

      {progress && <p className="text-sm text-congo-green">{progress}</p>}
      <button type="submit" disabled={status === "loading"} className="btn-primary disabled:opacity-60">
        {status === "loading" ? "Publication…" : "Créer l'article"}
      </button>
    </form>
  );
}
