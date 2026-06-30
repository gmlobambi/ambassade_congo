type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const ICONS: Record<string, React.ReactNode> = {
  passport: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <circle cx="12" cy="10" r="3" />
      <path d="M9 16.5h6" />
    </>
  ),
  visa: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
    </>
  ),
  "etat-civil": (
    <>
      <path d="M6 3h12v15l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 11.5h4" />
    </>
  ),
  legalisation: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M9.5 9l1.8 1.8 3.2-3.6" />
      <path d="M8.5 14l-1.2 6 4.7-2.4 4.7 2.4-1.2-6" />
    </>
  ),
  procuration: (
    <>
      <path d="M4 20.5h16" />
      <path d="M14.8 4.3l4.9 4.9L9.2 19.7H4.3v-4.9z" />
      <path d="M13.3 5.8l4.9 4.9" />
    </>
  ),
  formulaires: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2.5" />
      <path d="M9.5 8h5M9.5 12h5M9.5 16h3" />
    </>
  ),
  rdv: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M9 15l2 2 4-4" />
    </>
  ),
};

export function ServiceIcon({ name, className = "h-6 w-6" }: IconProps & { name: string }) {
  return (
    <svg {...base} className={className} aria-hidden>
      {ICONS[name] ?? ICONS.formulaires}
    </svg>
  );
}
