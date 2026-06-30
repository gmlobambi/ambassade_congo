"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Armoiries } from "@/components/Armoiries";

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const initialError = params.get("error") === "acces_refuse"
    ? "Accès réservé au personnel de l'ambassade."
    : "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Identifiants incorrects.");
      setLoading(false);
      return;
    }
    const next = params.get("next") ?? "/admin";
    router.push(next);
    router.refresh();
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <Armoiries size={56} />
          <h1 className="mt-3 font-display text-2xl font-bold">Espace administration</h1>
          <p className="text-sm text-ink/60">Ambassade du Congo au Maroc</p>
        </div>
        <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
          {(error || initialError) && (
            <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">
              {error || initialError}
            </p>
          )}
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
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginInner />
    </Suspense>
  );
}
