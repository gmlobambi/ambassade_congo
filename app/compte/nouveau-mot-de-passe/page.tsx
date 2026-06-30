"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { AuthCard } from "@/components/compte/AuthCard";

function NouveauMotDePasseInner() {
  const params = useSearchParams();
  const token = params.get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("Lien invalide. Refaites une demande de réinitialisation.");
      return;
    }
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (password !== confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.rpc("reset_password", {
      p_token: token,
      p_new_password: password,
    });
    setLoading(false);
    if (error || data !== true) {
      setError("Lien expiré ou invalide. Refaites une demande de réinitialisation.");
      return;
    }
    setDone(true);
  }

  return (
    <AuthCard
      title="Nouveau mot de passe"
      subtitle="Choisissez un nouveau mot de passe"
      footer={!done && <Link href="/compte/mot-de-passe-oublie" className="text-ink/55 hover:underline">Renvoyer un lien</Link>}
    >
      {done ? (
        <div className="text-center">
          <p className="rounded-xl border border-congo-green/30 bg-congo-green/5 p-4 text-sm text-congo-green-dark">
            Mot de passe mis à jour avec succès.
          </p>
          <Link href="/compte/connexion" className="btn-primary mt-5">Se connecter</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">{error}</p>}
          <div>
            <label className="field-label" htmlFor="password">Nouveau mot de passe</label>
            <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field-input" autoComplete="new-password" />
          </div>
          <div>
            <label className="field-label" htmlFor="confirm">Confirmer</label>
            <input id="confirm" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="field-input" autoComplete="new-password" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
            {loading ? "Mise à jour…" : "Mettre à jour"}
          </button>
        </form>
      )}
    </AuthCard>
  );
}

export default function NouveauMotDePassePage() {
  return (
    <Suspense>
      <NouveauMotDePasseInner />
    </Suspense>
  );
}
