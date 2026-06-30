"use client";

import { useState } from "react";
import { TYPES_SERVICE } from "@/lib/options";
import { createClient } from "@/lib/supabase/client";

type Status = "idle" | "loading" | "success" | "error";

export function NouveauDossierForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [numero, setNumero] = useState("");
  const [recu, setRecu] = useState("");
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState<"virement" | "especes">("virement");
  const [fileName, setFileName] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    const fd = new FormData(e.currentTarget);

    // Upload de la preuve de paiement (image) si virement
    let preuve_path: string | null = null;
    const file = fd.get("preuve") as File | null;
    if (mode === "virement" && file && file.size > 0) {
      if (file.size > 6 * 1024 * 1024) {
        setStatus("error");
        setMessage("L'image de preuve ne doit pas dépasser 6 Mo.");
        return;
      }
      const supabase = createClient();
      const ext = (file.name.split(".").pop() || "img").toLowerCase();
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage
        .from("preuves-paiement")
        .upload(path, file, { contentType: file.type || "image/*", upsert: false });
      if (error) {
        setStatus("error");
        setMessage("Échec de l'envoi de la preuve de paiement. Réessayez.");
        return;
      }
      preuve_path = path;
    }

    const payload: Record<string, unknown> = {
      type_service: fd.get("type_service"),
      nom: fd.get("nom"),
      passeport: fd.get("passeport"),
      email: fd.get("email"),
      telephone: fd.get("telephone"),
      mode_paiement: mode,
      montant_paye: fd.get("montant_paye") || null,
      preuve_path,
      declaration: fd.get("declaration") === "on",
    };

    try {
      const res = await fetch("/api/dossiers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Une erreur est survenue.");
        return;
      }
      setNumero(data.numero);
      setRecu(data.recu ?? "");
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Connexion impossible. Veuillez réessayer.");
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-congo-green/10">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-congo-green">
            <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-4 font-display text-xl font-bold">Dossier déposé</h3>
        <p className="mt-2 text-sm text-ink/70">Conservez votre numéro de dossier pour le suivi :</p>
        <p className="mt-3 rounded-xl bg-cream-deep px-4 py-3 font-mono text-lg font-bold tracking-wide text-congo-green">{numero}</p>
        <p className="mt-3 text-xs text-ink/55">Un récépissé vous a été envoyé par email (si la messagerie est activée).</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {recu && (
            <a
              href={`data:application/pdf;base64,${recu}`}
              download={`recepisse-${numero}.pdf`}
              className="btn-primary"
            >
              Télécharger le récépissé (PDF)
            </a>
          )}
          <a href="/dossiers/suivi" className="btn-outline">Suivre mon dossier</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === "error" && (
        <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">{message}</p>
      )}

      <div>
        <label className="field-label" htmlFor="type_service">Type de service *</label>
        <select id="type_service" name="type_service" required className="field-input" defaultValue="">
          <option value="" disabled>Choisir…</option>
          {TYPES_SERVICE.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="nom">Nom complet *</label>
          <input id="nom" name="nom" required className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="passeport">Numéro de passeport *</label>
          <input id="passeport" name="passeport" required className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="telephone">Téléphone</label>
          <input id="telephone" name="telephone" type="tel" className="field-input" />
        </div>
      </div>

      <fieldset>
        <legend className="field-label">Mode de paiement *</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm transition ${mode === "virement" ? "border-congo-green bg-congo-green/5" : "border-sand bg-white"}`}>
            <input type="radio" name="mode_paiement" value="virement" checked={mode === "virement"} onChange={() => setMode("virement")} className="mt-0.5 accent-congo-green" />
            <span><strong>🏦 Virement bancaire</strong><br /><span className="text-ink/60">Joindre l'image de la preuve.</span></span>
          </label>
          <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm transition ${mode === "especes" ? "border-congo-green bg-congo-green/5" : "border-sand bg-white"}`}>
            <input type="radio" name="mode_paiement" value="especes" checked={mode === "especes"} onChange={() => setMode("especes")} className="mt-0.5 accent-congo-green" />
            <span><strong>💵 Espèces à l'ambassade</strong><br /><span className="text-ink/60">Règlement au guichet consulaire.</span></span>
          </label>
        </div>
      </fieldset>

      {mode === "virement" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="preuve">Preuve de paiement (image — tous formats)</label>
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-congo-green/50 bg-congo-green/5 px-4 py-3 text-sm text-ink/70 transition hover:bg-congo-green/10">
              <span>{fileName || "Choisir une image (capture du virement)…"}</span>
              <span className="btn-outline px-3 py-1.5 text-xs">Parcourir</span>
              <input
                id="preuve"
                name="preuve"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
              />
            </label>
          </div>
          <div>
            <label className="field-label" htmlFor="montant_paye">Montant payé (MAD)</label>
            <input id="montant_paye" name="montant_paye" type="number" min={0} step="0.01" className="field-input" />
          </div>
          <p className="text-xs text-ink/55 sm:col-span-2">
            L'image de la preuve est transmise de façon sécurisée au service consulaire. Aucun dossier
            n'est instruit avant validation du paiement par un agent.
          </p>
        </div>
      )}

      <label className="flex items-start gap-3 text-sm text-ink/75">
        <input type="checkbox" name="declaration" required className="mt-0.5 h-4 w-4 shrink-0 accent-congo-green" />
        <span>Je certifie sur l'honneur l'exactitude des informations fournies. *</span>
      </label>

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
        {status === "loading" ? "Dépôt en cours…" : "Déposer mon dossier"}
      </button>
    </form>
  );
}
