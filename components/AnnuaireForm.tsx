"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Status = "idle" | "loading" | "success" | "error";

export function AnnuaireForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const fd = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error } = await supabase.from("annuaire").insert({
      nom: String(fd.get("nom") ?? "").trim(),
      type: String(fd.get("type") ?? "auto-entrepreneur"),
      activite: String(fd.get("activite") ?? "").trim() || null,
      ville: String(fd.get("ville") ?? "").trim() || null,
      telephone: String(fd.get("telephone") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim() || null,
      description: String(fd.get("description") ?? "").trim() || null,
      valide: false,
    });
    if (error) {
      setStatus("error");
      setMessage("Inscription impossible. Veuillez réessayer.");
      return;
    }
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-congo-green/30 bg-congo-green/5 p-5 text-sm text-congo-green-dark">
        Merci ! Votre inscription a été reçue. Elle sera publiée après validation par l'ambassade.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === "error" && (
        <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">{message}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="nom">Nom / Raison sociale *</label>
          <input id="nom" name="nom" required className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="type">Type</label>
          <select id="type" name="type" className="field-input" defaultValue="auto-entrepreneur">
            <option value="auto-entrepreneur">Auto-entrepreneur</option>
            <option value="entreprise">Entreprise</option>
            <option value="association">Association</option>
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="activite">Activité / Profession</label>
          <input id="activite" name="activite" className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="ville">Ville</label>
          <input id="ville" name="ville" className="field-input" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="telephone">Téléphone *</label>
          <input id="telephone" name="telephone" type="tel" required className="field-input" autoComplete="tel" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className="field-input" autoComplete="email" />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="description">Présentation</label>
        <textarea id="description" name="description" rows={3} className="field-input resize-y" />
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
        {status === "loading" ? "Envoi…" : "S'inscrire à l'annuaire"}
      </button>
    </form>
  );
}
