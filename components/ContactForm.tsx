"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Une erreur est survenue.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Connexion impossible. Veuillez réessayer.");
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-congo-green/10">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-congo-green">
            <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-4 font-display text-xl font-bold">Message envoyé</h3>
        <p className="mt-2 text-sm text-ink/70">
          Merci, votre message a bien été transmis au service concerné. Nous vous répondrons dans les meilleurs délais.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === "error" && (
        <p className="rounded-xl border border-congo-red/30 bg-congo-red/5 px-4 py-3 text-sm text-congo-red-dark">{message}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="nom">Nom complet *</label>
          <input id="nom" name="nom" required className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required className="field-input" />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="objet">Objet</label>
        <input id="objet" name="objet" className="field-input" />
      </div>
      <div>
        <label className="field-label" htmlFor="message">Message *</label>
        <textarea id="message" name="message" required rows={5} className="field-input resize-y" />
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
        {status === "loading" ? "Envoi…" : "Envoyer le message"}
      </button>
    </form>
  );
}
