import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  DEFAULT_CONTACT,
  DEFAULT_BANK,
  DEFAULT_HORAIRES,
  DEFAULT_AMBASSADEUR,
} from "@/lib/data";

async function loadParams() {
  const supabase = await createClient();
  const { data } = await supabase.from("parametres").select("key, value");
  const map: Record<string, Record<string, unknown>> = {};
  (data ?? []).forEach((r) => (map[r.key] = r.value as Record<string, unknown>));
  return map;
}

async function saveParam(key: string, value: Record<string, unknown>) {
  "use server";
  const sb = await createClient();
  await sb.from("parametres").upsert({ key, value }, { onConflict: "key" });
  revalidatePath("/admin/parametres");
  revalidatePath("/", "layout");
}

export default async function AdminParametres() {
  const params = await loadParams();
  const contact = { ...DEFAULT_CONTACT, ...(params.contact ?? {}) };
  const bank = { ...DEFAULT_BANK, ...(params.coordonnees_bancaires ?? {}) };
  const horaires = { ...DEFAULT_HORAIRES, ...(params.horaires ?? {}) };
  const amb = { ...DEFAULT_AMBASSADEUR, ...(params.ambassadeur ?? {}) };

  async function saveContact(fd: FormData) {
    "use server";
    await saveParam("contact", {
      adresse: String(fd.get("adresse") ?? ""),
      ville: String(fd.get("ville") ?? ""),
      telephone: String(fd.get("telephone") ?? ""),
      email: String(fd.get("email") ?? ""),
      whatsapp: String(fd.get("whatsapp") ?? ""),
      maps: String(fd.get("maps") ?? ""),
    });
  }
  async function saveBank(fd: FormData) {
    "use server";
    await saveParam("coordonnees_bancaires", {
      banque: String(fd.get("banque") ?? ""),
      titulaire: String(fd.get("titulaire") ?? ""),
      iban: String(fd.get("iban") ?? ""),
      swift: String(fd.get("swift") ?? ""),
      rib: String(fd.get("rib") ?? ""),
    });
  }
  async function saveHoraires(fd: FormData) {
    "use server";
    await saveParam("horaires", {
      consulaire: String(fd.get("consulaire") ?? ""),
      administratif: String(fd.get("administratif") ?? ""),
      fermeture: String(fd.get("fermeture") ?? ""),
    });
  }
  async function saveAmb(fd: FormData) {
    "use server";
    await saveParam("ambassadeur", {
      nom: String(fd.get("nom") ?? ""),
      titre: String(fd.get("titre") ?? ""),
      extrait: String(fd.get("extrait") ?? ""),
      message: String(fd.get("message") ?? ""),
      photo_url: String(fd.get("photo_url") ?? "") || null,
    });
  }

  const F = ({ label, name, defaultValue }: { label: string; name: string; defaultValue?: string }) => (
    <div>
      <label className="field-label" htmlFor={name}>{label}</label>
      <input id={name} name={name} defaultValue={defaultValue} className="field-input" />
    </div>
  );

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-2xl font-bold">Paramètres de l'ambassade</h1>
        <p className="mt-1 text-sm text-ink/60">Réservé aux administrateurs. Ces valeurs alimentent le site public.</p>
      </div>

      <form action={saveContact} className="card space-y-4 p-6">
        <h2 className="font-display text-lg font-bold">Coordonnées</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Adresse" name="adresse" defaultValue={contact.adresse} />
          <F label="Ville" name="ville" defaultValue={contact.ville} />
          <F label="Téléphone" name="telephone" defaultValue={contact.telephone} />
          <F label="Email" name="email" defaultValue={contact.email} />
          <F label="WhatsApp" name="whatsapp" defaultValue={contact.whatsapp} />
          <F label="Lien Google Maps" name="maps" defaultValue={contact.maps} />
        </div>
        <button className="btn-primary">Enregistrer</button>
      </form>

      <form action={saveBank} className="card space-y-4 p-6">
        <h2 className="font-display text-lg font-bold">Coordonnées bancaires (virement)</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Titulaire" name="titulaire" defaultValue={bank.titulaire} />
          <F label="Banque" name="banque" defaultValue={bank.banque} />
          <F label="IBAN" name="iban" defaultValue={bank.iban} />
          <F label="SWIFT / BIC" name="swift" defaultValue={bank.swift} />
          <F label="RIB" name="rib" defaultValue={bank.rib} />
        </div>
        <button className="btn-primary">Enregistrer</button>
      </form>

      <form action={saveHoraires} className="card space-y-4 p-6">
        <h2 className="font-display text-lg font-bold">Horaires</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Consulaire" name="consulaire" defaultValue={horaires.consulaire} />
          <F label="Administratif" name="administratif" defaultValue={horaires.administratif} />
          <F label="Fermeture" name="fermeture" defaultValue={horaires.fermeture} />
        </div>
        <button className="btn-primary">Enregistrer</button>
      </form>

      <form action={saveAmb} className="card space-y-4 p-6">
        <h2 className="font-display text-lg font-bold">Mot de l'Ambassadeur</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Nom" name="nom" defaultValue={amb.nom} />
          <F label="Titre" name="titre" defaultValue={amb.titre} />
        </div>
        <F label="URL de la photo" name="photo_url" defaultValue={amb.photo_url ?? ""} />
        <div>
          <label className="field-label" htmlFor="extrait">Extrait (page d'accueil)</label>
          <textarea id="extrait" name="extrait" rows={2} defaultValue={amb.extrait} className="field-input resize-y" />
        </div>
        <div>
          <label className="field-label" htmlFor="message">Message complet</label>
          <textarea id="message" name="message" rows={6} defaultValue={amb.message} className="field-input resize-y" />
        </div>
        <button className="btn-primary">Enregistrer</button>
      </form>
    </div>
  );
}
