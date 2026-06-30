"use client";

import { useState } from "react";

export function ResendConfirmation({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "loading" | "sent">("idle");

  async function resend() {
    setState("loading");
    await fetch("/api/compte/confirmation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setState("sent");
  }

  if (state === "sent") {
    return <p className="text-sm text-congo-green">Email renvoyé. Pensez à vérifier vos spams.</p>;
  }

  return (
    <button onClick={resend} disabled={state === "loading"} className="btn-primary disabled:opacity-60">
      {state === "loading" ? "Envoi…" : "Renvoyer l'email de confirmation"}
    </button>
  );
}
