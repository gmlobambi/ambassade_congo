"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { STATUT_LABELS } from "@/lib/types";
import { formatDateTime } from "@/lib/format";

type Etape = { statut: string; note: string | null; created_at: string };
type Suivi = {
  numero: string;
  type_service: string;
  statut: string;
  created_at: string;
  etapes: Etape[];
};

export function SuiviForm() {
  const [numero, setNumero] = useState("");
  const [result, setResult] = useState<Suivi | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "notfound">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!numero.trim()) return;
    setState("loading");
    setResult(null);
    const supabase = createClient();
    const { data } = await supabase.rpc("suivi_dossier", { p_numero: numero });
    if (data) {
      setResult(data as Suivi);
      setState("idle");
    } else {
      setState("notfound");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          placeholder="Numéro de dossier (ex. DOSS-2026-AB12)"
          className="field-input flex-1"
          aria-label="Numéro de dossier"
        />
        <button type="submit" className="btn-primary" disabled={state === "loading"}>
          {state === "loading" ? "Recherche…" : "Suivre"}
        </button>
      </form>

      {state === "notfound" && (
        <p className="mt-5 rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">
          Aucun dossier ne correspond à ce numéro. Vérifiez votre saisie.
        </p>
      )}

      {result && (
        <div className="mt-6 card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-sm text-ink/55">{result.numero}</p>
              <h3 className="font-display text-lg font-bold">{result.type_service}</h3>
            </div>
            <span className="rounded-full bg-congo-green/10 px-3 py-1 text-sm font-semibold text-congo-green">
              {STATUT_LABELS[result.statut] ?? result.statut}
            </span>
          </div>

          <ol className="mt-6 space-y-4 border-l-2 border-sand pl-5">
            {result.etapes.length > 0 ? (
              result.etapes.map((e, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[26px] top-1 grid h-4 w-4 place-items-center rounded-full bg-congo-green ring-4 ring-cream" />
                  <p className="text-sm font-semibold text-ink">{STATUT_LABELS[e.statut] ?? e.statut}</p>
                  {e.note && <p className="text-sm text-ink/65">{e.note}</p>}
                  <p className="text-xs text-ink/45">{formatDateTime(e.created_at)}</p>
                </li>
              ))
            ) : (
              <li className="text-sm text-ink/55">Dossier reçu le {formatDateTime(result.created_at)}.</li>
            )}
          </ol>
        </div>
      )}
    </div>
  );
}
