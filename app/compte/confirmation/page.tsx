"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthCard } from "@/components/compte/AuthCard";

function ConfirmationInner() {
  const params = useSearchParams();
  const router = useRouter();
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    const token = params.get("token");
    if (!token) {
      setState("error");
      return;
    }
    (async () => {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("confirm_email", { p_token: token });
      setState(!error && data === true ? "ok" : "error");
    })();
  }, [params]);

  return (
    <AuthCard title="Confirmation de votre email">
      {state === "loading" && <p className="text-center text-sm text-ink/60">Vérification en cours…</p>}

      {state === "ok" && (
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-congo-green/10">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-congo-green">
              <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="mt-4 text-ink/75">Votre adresse email est confirmée. Votre espace est désormais actif.</p>
          <button
            onClick={() => { router.push("/compte"); router.refresh(); }}
            className="btn-primary mt-5"
          >
            Accéder à mon espace
          </button>
        </div>
      )}

      {state === "error" && (
        <div className="text-center">
          <p className="text-ink/75">Ce lien de confirmation est invalide ou expiré.</p>
          <p className="mt-2 text-sm text-ink/55">Connectez-vous pour recevoir un nouveau lien de confirmation.</p>
          <Link href="/compte/connexion" className="btn-primary mt-5">Se connecter</Link>
        </div>
      )}
    </AuthCard>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationInner />
    </Suspense>
  );
}
