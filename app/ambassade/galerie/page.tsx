import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Galerie photos officielle de l'Ambassade du Congo au Maroc.",
};

export default function GaleriePage() {
  const tiles = Array.from({ length: 8 });
  return (
    <>
      <PageHeader
        eyebrow="L'ambassade"
        title="Galerie officielle"
        subtitle="Moments forts de la vie de l'ambassade et de la communauté congolaise au Maroc."
        breadcrumb={[{ label: "Ambassade" }, { label: "Galerie" }]}
      />
      <section className="container-page py-14">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {tiles.map((_, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-2xl bg-congo-green-deep">
              <div className="absolute inset-0 grid place-items-center">
                <div className="h-16 w-16 bg-[url(/images/armoiries-congo.jpg)] bg-contain bg-center bg-no-repeat opacity-25" />
              </div>
              <div className="tricolor-bar absolute bottom-0 left-0 right-0 h-1" />
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink/55">
          Les photographies officielles seront publiées prochainement par le service de communication.
        </p>
      </section>
    </>
  );
}
