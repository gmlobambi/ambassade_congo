import Image from "next/image";

/** Armoiries officielles de la République du Congo. */
export function Armoiries({
  size = 44,
  className = "",
  priority = false,
}: {
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/armoiries-congo.jpg"
      alt="Armoiries de la République du Congo"
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
