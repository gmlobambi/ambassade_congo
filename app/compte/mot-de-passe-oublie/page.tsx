"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthCard } from "@/components/compte/AuthCard";

export default function MotDePasseOubliePage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/compte/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setSent(true);
    setLoading(false);
  }

  return (
    <AuthCard
      title="Mot de passe oublié"
      subtitle="Recevez un lien de réinitialisation par email"
      footer={
        <Link href="/compte/connexion" className="text-ink/55 hover:underline">← Retour à la connexion</Link>
      }
    >
      {sent ? (
        <div className="rounded-xl border border-congo-green/30 bg-congo-green/5 p-5 text-sm text-congo-green-dark">
          Si un compte existe pour <strong>{email}</strong>, un lien de réinitialisation vient d'être envoyé.
          Vérifiez votre boîte mail.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="field-label" htmlFor="email">Email du compte</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field-input" autoComplete="email" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
            {loading ? "Envoi…" : "Envoyer le lien"}
          </button>
        </form>
      )}
    </AuthCard>
  );
}
