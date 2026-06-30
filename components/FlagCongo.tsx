/** Drapeau de la République du Congo (bande diagonale or, vert en haut, rouge en bas). */
export function FlagCongo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 3 2"
      className={className}
      role="img"
      aria-label="Drapeau de la République du Congo"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="3" height="2" fill="#FBDE4A" />
      <polygon points="0,0 2.7,0 0,1.8" fill="#009543" />
      <polygon points="3,0.2 3,2 0.3,2" fill="#DC241F" />
    </svg>
  );
}
