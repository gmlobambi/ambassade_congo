"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function DeleteAccount() {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  async function remove() {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.rpc("delete_own_account");
    if (error) {
      setLoading(false);
      alert("Suppression impossible. Réessayez.");
      return;
    }
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (!confirming) {
    return (
      <button onClick={() => setConfirming(true)} className="btn-outline text-congo-red hover:border-congo-red">
        Supprimer mon compte
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-congo-red/30 bg-congo-red/5 p-4">
      <p className="text-sm text-ink/80">
        Cette action est définitive : votre compte et son accès seront supprimés. Vos dossiers
        restent archivés par l'ambassade pour le suivi administratif.
      </p>
      <div className="mt-3 flex gap-2">
        <button onClick={remove} disabled={loading} className="btn-red px-4 py-1.5 text-xs disabled:opacity-60">
          {loading ? "Suppression…" : "Confirmer la suppression"}
        </button>
        <button onClick={() => setConfirming(false)} className="btn-outline px-4 py-1.5 text-xs">Annuler</button>
      </div>
    </div>
  );
}
