"use client";

import { useState } from "react";
import type { Alerte } from "@/lib/types";

const STYLES: Record<Alerte["niveau"], string> = {
  info: "bg-congo-gold text-ink",
  warning: "bg-congo-gold-light text-ink",
  urgent: "bg-congo-red text-white",
};

export function AlertBanner({ alerte }: { alerte: Alerte }) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div className={`${STYLES[alerte.niveau]} relative`}>
      <div className="container-page flex items-center gap-3 py-2.5 text-sm">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0">
          <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="flex-1 font-medium">{alerte.message}</p>
        <button
          onClick={() => setClosed(true)}
          aria-label="Fermer l'alerte"
          className="shrink-0 rounded-full p-1 transition hover:bg-black/10"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
