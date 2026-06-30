import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { getContact, getHoraires } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Coordonnées, horaires et formulaire de contact de l'Ambassade du Congo au Maroc.",
};

export default async function ContactPage() {
  const [contact, horaires] = await Promise.all([getContact(), getHoraires()]);
  const wa = contact.whatsapp.replace(/[^0-9]/g, "");

  return (
    <>
      <PageHeader
        eyebrow="Nous joindre"
        title="Contact"
        subtitle="Le service consulaire est à votre écoute pour toute question ou démarche."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Coordonnées</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/75">
              <li className="flex gap-3"><span>📍</span><span>{contact.adresse}, {contact.ville}</span></li>
              <li className="flex gap-3"><span>📞</span><a href={`tel:${contact.telephone.replace(/\s/g, "")}`} className="hover:text-congo-green">{contact.telephone}</a></li>
              <li className="flex gap-3"><span>✉️</span><a href={`mailto:${contact.email}`} className="hover:text-congo-green">{contact.email}</a></li>
            </ul>
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 bg-[#25D366] hover:bg-[#1da851] focus-visible:ring-[#25D366]">
              WhatsApp Business — urgences consulaires
            </a>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Horaires d'ouverture</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              <li><strong>Section consulaire :</strong> {horaires.consulaire}</li>
              <li><strong>Administratif :</strong> {horaires.administratif}</li>
              <li className="text-ink/55">{horaires.fermeture}</li>
            </ul>
          </div>

          <div className="card overflow-hidden">
            <iframe
              title="Localisation de l'ambassade"
              className="h-64 w-full border-0"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.adresse + " " + contact.ville)}&output=embed`}
            />
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold">Formulaire de contact</h2>
          <p className="mt-1 text-sm text-ink/60">Nous vous répondrons dans les meilleurs délais.</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
