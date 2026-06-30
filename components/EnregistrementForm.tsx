"use client";

import { useState } from "react";
import { VILLES_MAROC, RAISONS_SEJOUR, SITUATIONS_FAMILIALES } from "@/lib/options";

type Status = "idle" | "loading" | "success" | "error";

export function EnregistrementForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [numero, setNumero] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    payload.declaration = fd.get("declaration") === "on" ? (true as never) : (false as never);

    try {
      const res = await fetch("/api/enregistrement", {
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
        <h3 className="mt-4 font-display text-xl font-bold">Enregistrement reçu</h3>
        <p className="mt-2 text-sm text-ink/70">
          Votre demande a bien été transmise au service consulaire. Conservez votre
          numéro d'enregistrement :
        </p>
        <p className="mt-3 rounded-xl bg-cream-deep px-4 py-3 font-mono text-lg font-bold tracking-wide text-congo-green">
          {numero}
        </p>
        <p className="mt-3 text-xs text-ink/55">
          Un email de confirmation vous a été adressé (si le service de messagerie est activé).
          Votre dossier est en attente de validation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {status === "error" && (
        <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">
          {message}
        </p>
      )}

      <fieldset className="space-y-4">
        <legend className="eyebrow mb-2">Identité</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="nom">Nom *</label>
            <input id="nom" name="nom" required className="field-input" autoComplete="family-name" />
          </div>
          <div>
            <label className="field-label" htmlFor="prenom">Prénom(s) *</label>
            <input id="prenom" name="prenom" required className="field-input" autoComplete="given-name" />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="eyebrow mb-2">Passeport</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="passeport">Numéro de passeport *</label>
            <input id="passeport" name="passeport" required className="field-input" />
          </div>
          <div>
            <label className="field-label" htmlFor="passeport_exp">Date d'expiration *</label>
            <input id="passeport_exp" name="passeport_exp" type="date" required className="field-input" />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="eyebrow mb-2">Résidence au Maroc</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="ville_maroc">Ville de résidence *</label>
            <select id="ville_maroc" name="ville_maroc" required className="field-input" defaultValue="">
              <option value="" disabled>Choisir…</option>
              {VILLES_MAROC.map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="adresse_maroc">Adresse complète *</label>
            <input id="adresse_maroc" name="adresse_maroc" required className="field-input" />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="eyebrow mb-2">Séjour</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="raison_sejour">Raison du séjour *</label>
            <select id="raison_sejour" name="raison_sejour" required className="field-input" defaultValue="">
              <option value="" disabled>Choisir…</option>
              {RAISONS_SEJOUR.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="date_arrivee">Date d'arrivée au Maroc *</label>
            <input id="date_arrivee" name="date_arrivee" type="date" required className="field-input" />
          </div>
          <div>
            <label className="field-label" htmlFor="duree_sejour">Durée prévue du séjour</label>
            <input id="duree_sejour" name="duree_sejour" className="field-input" placeholder="ex. 2 ans" />
          </div>
          <div>
            <label className="field-label" htmlFor="situation_fam">Situation familiale</label>
            <select id="situation_fam" name="situation_fam" className="field-input" defaultValue="">
              <option value="">—</option>
              {SITUATIONS_FAMILIALES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="eyebrow mb-2">Contact</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="telephone">Téléphone au Maroc *</label>
            <input id="telephone" name="telephone" type="tel" required className="field-input" autoComplete="tel" />
          </div>
          <div>
            <label className="field-label" htmlFor="email">Email *</label>
            <input id="email" name="email" type="email" required className="field-input" autoComplete="email" />
          </div>
          <div>
            <label className="field-label" htmlFor="nb_charges">Personnes à charge</label>
            <input id="nb_charges" name="nb_charges" type="number" min={0} defaultValue={0} className="field-input" />
          </div>
          <div>
            <label className="field-label" htmlFor="urgence_contact">Contact d'urgence (nom + tél.)</label>
            <input id="urgence_contact" name="urgence_contact" className="field-input" />
          </div>
        </div>
      </fieldset>

      <label className="flex items-start gap-3 text-sm text-ink/75">
        <input type="checkbox" name="declaration" required className="mt-0.5 h-4 w-4 shrink-0 accent-congo-green" />
        <span>
          Je certifie sur l'honneur l'exactitude des informations fournies et j'accepte
          qu'elles soient traitées par l'ambassade dans le respect de la confidentialité. *
        </span>
      </label>

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
        {status === "loading" ? "Envoi en cours…" : "Soumettre mon enregistrement"}
      </button>
    </form>
  );
}
