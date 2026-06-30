"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function DocUpload({ dossierId }: { dossierId: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setStatus("error");
      setMessage("Le fichier ne doit pas dépasser 8 Mo.");
      return;
    }
    setStatus("loading");
    setMessage("");
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    const uid = auth.user?.id;
    if (!uid) {
      setStatus("error");
      setMessage("Session expirée.");
      return;
    }
    const ext = (file.name.split(".").pop() || "bin").toLowerCase();
    const path = `${uid}/${dossierId}/${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("documents-dossiers")
      .upload(path, file, { contentType: file.type || "application/octet-stream" });
    if (upErr) {
      setStatus("error");
      setMessage("Échec de l'envoi du document.");
      return;
    }
    const { error: dbErr } = await supabase.from("documents_dossier").insert({
      dossier_id: dossierId,
      nom_fichier: file.name,
      type_doc: "piece_citoyen",
      storage_path: path,
    });
    if (dbErr) {
      setStatus("error");
      setMessage("Document envoyé mais non enregistré. Réessayez.");
      return;
    }
    setStatus("idle");
    router.refresh();
  }

  return (
    <div>
      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-congo-green/50 bg-congo-green/5 px-4 py-3 text-sm text-ink/70 transition hover:bg-congo-green/10">
        <span>{status === "loading" ? "Envoi en cours…" : "Ajouter une pièce (PDF ou image, max 8 Mo)"}</span>
        <span className="btn-outline px-3 py-1.5 text-xs">Parcourir</span>
        <input type="file" accept="image/*,application/pdf" className="hidden" onChange={onChange} disabled={status === "loading"} />
      </label>
      {status === "error" && <p className="mt-2 text-sm text-congo-red-dark">{message}</p>}
    </div>
  );
}
