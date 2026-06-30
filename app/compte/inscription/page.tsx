"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { AuthCard } from "@/components/compte/AuthCard";

export default function InscriptionPage() {
  const router = useRouter();
  const [form, setForm] = useState({ full_name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.full_name } },
    });
    if (signUpError) {
      setError(
        signUpError.message.includes("already")
          ? "Un compte existe déjà avec cet email."
          : "Inscription impossible. Réessayez.",
      );
      setLoading(false);
      return;
    }
    // Envoi de l'email de confirmation (jeton à durée de vie limitée)
    await fetch("/api/compte/confirmation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.email }),
    });

    // On ouvre la session (l'accès restera bloqué tant que l'email n'est pas confirmé)
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });
    if (signInError) {
      router.push("/compte/connexion");
      return;
    }
    router.push("/compte");
    router.refresh();
  }

  return (
    <AuthCard
      title="Créer mon compte"
      subtitle="Votre compte est actif immédiatement"
      footer={
        <p>
          Déjà inscrit ?{" "}
          <Link href="/compte/connexion" className="font-semibold text-congo-green hover:underline">Se connecter</Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">{error}</p>}
        <div>
          <label className="field-label" htmlFor="full_name">Nom complet</label>
          <input id="full_name" required value={form.full_name} onChange={(e) => set("full_name", e.target.value)} className="field-input" autoComplete="name" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Email</label>
          <input id="email" type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} className="field-input" autoComplete="email" />
        </div>
        <div>
          <label className="field-label" htmlFor="password">Mot de passe</label>
          <input id="password" type="password" required value={form.password} onChange={(e) => set("password", e.target.value)} className="field-input" autoComplete="new-password" />
        </div>
        <div>
          <label className="field-label" htmlFor="confirm">Confirmer le mot de passe</label>
          <input id="confirm" type="password" required value={form.confirm} onChange={(e) => set("confirm", e.target.value)} className="field-input" autoComplete="new-password" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
          {loading ? "Création…" : "Créer mon compte"}
        </button>
      </form>
    </AuthCard>
  );
}
