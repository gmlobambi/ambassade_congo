"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function CitizenReply({ dossierId }: { dossierId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.from("dossier_messages").insert({
      dossier_id: dossierId,
      auteur: "citoyen",
      message: message.trim(),
    });
    setLoading(false);
    if (!error) {
      setMessage("");
      router.refresh();
    }
  }

  return (
    <form onSubmit={send} className="mt-4 flex flex-col gap-2 sm:flex-row">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Écrire un message à l'ambassade…"
        className="field-input flex-1"
      />
      <button type="submit" disabled={loading} className="btn-primary whitespace-nowrap disabled:opacity-60">
        {loading ? "Envoi…" : "Envoyer"}
      </button>
    </form>
  );
}
