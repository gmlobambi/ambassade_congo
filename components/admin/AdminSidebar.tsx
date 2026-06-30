"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Armoiries } from "@/components/Armoiries";

const LINKS = [
  { href: "/admin", label: "Tableau de bord", exact: true },
  { href: "/admin/enregistrements", label: "Enregistrements" },
  { href: "/admin/dossiers", label: "Dossiers" },
  { href: "/admin/comptes", label: "Comptes" },
  { href: "/admin/actualites", label: "Actualités" },
  { href: "/admin/alertes", label: "Alertes" },
  { href: "/admin/parametres", label: "Paramètres" },
];

export function AdminSidebar({ name, role }: { name: string; role: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  const nav = (
    <nav className="space-y-1">
      {LINKS.map((l) => {
        const active = l.exact ? pathname === l.href : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              active ? "bg-congo-green text-white" : "text-cream/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Top bar mobile */}
      <div className="flex items-center justify-between bg-congo-green-deep px-4 py-3 text-cream lg:hidden">
        <span className="flex items-center gap-2 font-display font-bold"><Armoiries size={28} className="rounded bg-white/90 p-0.5" /> Administration</span>
        <button onClick={() => setOpen((v) => !v)} aria-label="Menu" className="rounded-lg p-2 ring-1 ring-white/20">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </div>
      {open && <div className="bg-congo-green-deep px-4 pb-4 lg:hidden">{nav}<button onClick={logout} className="mt-3 w-full rounded-xl px-4 py-2.5 text-left text-sm text-cream/70 hover:bg-white/10">Se déconnecter</button></div>}

      {/* Sidebar desktop */}
      <aside className="hidden w-64 shrink-0 flex-col bg-congo-green-deep p-5 lg:flex">
        <div className="flex items-center gap-2 px-2">
          <Armoiries size={36} className="rounded bg-white/90 p-0.5" />
          <div className="leading-tight">
            <p className="font-display text-sm font-bold text-white">Administration</p>
            <p className="text-[11px] text-congo-gold">Ambassade du Congo</p>
          </div>
        </div>
        <div className="mt-6 flex-1">{nav}</div>
        <div className="border-t border-white/10 pt-4">
          <p className="px-4 text-sm font-medium text-white">{name}</p>
          <p className="px-4 text-xs capitalize text-cream/55">{role}</p>
          <button onClick={logout} className="mt-2 w-full rounded-xl px-4 py-2.5 text-left text-sm text-cream/75 hover:bg-white/10 hover:text-white">
            Se déconnecter
          </button>
        </div>
      </aside>
    </>
  );
}
