"use client";

import Link from "next/link";
import { useState } from "react";
import { Armoiries } from "./Armoiries";

type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string; desc?: string }[];
};

const NAV: NavItem[] = [
  {
    label: "Ambassade",
    children: [
      { label: "Présentation", href: "/ambassade/presentation" },
      { label: "Mot de l'Ambassadeur", href: "/ambassade/ambassadeur" },
      { label: "L'équipe consulaire", href: "/ambassade/equipe" },
      { label: "Galerie", href: "/ambassade/galerie" },
    ],
  },
  {
    label: "Services consulaires",
    children: [
      { label: "Passeport", href: "/consulaire/passeport" },
      { label: "Visa de tourisme", href: "/consulaire/visa/tourisme" },
      { label: "Visa d'affaires", href: "/consulaire/visa/affaires" },
      { label: "Visa de transit", href: "/consulaire/visa/transit" },
      { label: "Acte de naissance", href: "/consulaire/etat-civil/acte-naissance" },
      { label: "Acte de mariage", href: "/consulaire/etat-civil/acte-mariage" },
      { label: "Acte de décès", href: "/consulaire/etat-civil/acte-deces" },
      { label: "Légalisation", href: "/consulaire/legalisation" },
      { label: "Procuration", href: "/consulaire/procuration" },
      { label: "Formulaires PDF", href: "/consulaire/formulaires" },
    ],
  },
  {
    label: "Congo",
    children: [
      { label: "Présentation du Congo", href: "/congo/presentation" },
      { label: "Hymne & drapeau", href: "/congo/hymne" },
      { label: "Institutions", href: "/congo/institutions" },
      { label: "Culture & patrimoine", href: "/congo/culture" },
      { label: "Investir au Congo", href: "/congo/investir" },
    ],
  },
  {
    label: "Diaspora",
    children: [
      { label: "Annuaire", href: "/diaspora/annuaire" },
      { label: "Associations", href: "/diaspora/associations" },
      { label: "Espace étudiants", href: "/diaspora/etudiants" },
    ],
  },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Armoiries size={46} priority className="shrink-0" />
      <span className="leading-tight">
        <span className="block font-display text-[15px] font-bold text-ink">
          Ambassade du Congo
        </span>
        <span className="block text-[11px] font-medium uppercase tracking-wider text-congo-green">
          au Royaume du Maroc
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80">
      <div className="tricolor-bar h-1 w-full" />
      <nav className="container-page flex h-[68px] items-center justify-between gap-4">
        <Logo />

        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <button className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-white hover:text-congo-green">
                  {item.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="opacity-60">
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="invisible absolute left-0 top-full min-w-60 translate-y-1 rounded-2xl border border-sand bg-white p-2 opacity-0 shadow-[var(--shadow-card)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block rounded-xl px-3 py-2 text-sm text-ink/80 transition hover:bg-cream hover:text-congo-green"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                className="rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-white hover:text-congo-green"
              >
                {item.label}
              </Link>
            ),
          )}
          <Link href="/compte" className="ml-1 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-white hover:text-congo-green">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" /><path d="M5 20c0-3.3 3.1-5 7-5s7 1.7 7 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            Mon espace
          </Link>
          <Link href="/enregistrement" className="btn-primary ml-1">
            S'enregistrer
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand bg-white lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-sand bg-cream lg:hidden">
          <div className="container-page space-y-1 py-4">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    onClick={() =>
                      setExpanded((e) => (e === item.label ? null : item.label))
                    }
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-ink"
                  >
                    {item.label}
                    <svg
                      width="16" height="16" viewBox="0 0 24 24" fill="none"
                      className={`transition ${expanded === item.label ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {expanded === item.label && (
                    <div className="ml-3 border-l border-sand pl-3">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-ink/75 hover:text-congo-green"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/compte"
              onClick={() => setOpen(false)}
              className="btn-outline mt-2 w-full"
            >
              Mon espace
            </Link>
            <Link
              href="/enregistrement"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              S'enregistrer
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
