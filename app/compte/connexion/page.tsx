"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { AuthCard } from "@/components/compte/AuthCard";

function ConnexionInner() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      setError("Identifiants incorrects.");
      setLoading(false);
      return;
    }
    // Vérifie que le compte n'est pas désactivé
    const { data: profile } = await supabase
      .from("profiles")
      .select("status")
      .eq("id", data.user.id)
      .single();
    if (profile?.status === "disabled") {
      await supabase.auth.signOut();
      setError("Ce compte a été désactivé. Contactez l'ambassade.");
      setLoading(false);
      return;
    }
    router.push(params.get("next") ?? "/compte");
    router.refresh();
  }

  return (
    <AuthCard
      title="Connexion à mon espace"
      subtitle="Suivez vos demandes et échangez avec l'ambassade"
      footer={
        <>
          <p>
            Pas encore de compte ?{" "}
            <Link href="/compte/inscription" className="font-semibold text-congo-green hover:underline">Créer un compte</Link>
          </p>
          <p className="mt-1">
            <Link href="/compte/mot-de-passe-oublie" className="text-ink/55 hover:underline">Mot de passe oublié ?</Link>
          </p>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">{error}</p>}
        <div>
          <label className="field-label" htmlFor="email">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field-input" autoComplete="email" />
        </div>
        <div>
          <label className="field-label" htmlFor="password">Mot de passe</label>
          <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field-input" autoComplete="current-password" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
          {loading ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </AuthCard>
  );
}

export default function ConnexionPage() {
  return (
    <Suspense>
      <ConnexionInner />
    </Suspense>
  );
}
