import { createClient } from "@/lib/supabase/server";
import type {
  Actualite,
  Alerte,
  Ambassadeur,
  ContactInfo,
  CoordonneesBancaires,
  Evenement,
  Horaires,
} from "@/lib/types";

/** Récupère un paramètre de configuration (table parametres). */
export async function getParam<T>(key: string, fallback: T): Promise<T> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("parametres")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  return (data?.value as T) ?? fallback;
}

export const DEFAULT_CONTACT: ContactInfo = {
  adresse: "Avenue Imam Malik, Souissi",
  ville: "Rabat, Maroc",
  telephone: "+212 5 37 75 00 00",
  email: "contact@ambacongo-maroc.org",
  whatsapp: "+212 6 00 00 00 00",
  maps: "https://maps.google.com/?q=Ambassade+Congo+Rabat",
};

export const DEFAULT_BANK: CoordonneesBancaires = {
  banque: "—",
  titulaire: "Ambassade de la République du Congo",
  iban: "—",
  swift: "—",
  rib: "—",
};

export const DEFAULT_HORAIRES: Horaires = {
  consulaire: "Lundi au vendredi : 9h00 - 13h00",
  administratif: "Lundi au vendredi : 9h00 - 16h00",
  fermeture: "Samedi, dimanche et jours fériés",
};

export const DEFAULT_AMBASSADEUR: Ambassadeur = {
  nom: "S.E.M. Bienvenu Okiemy",
  titre:
    "Ambassadeur Extraordinaire et Plénipotentiaire de la République du Congo auprès du Royaume du Maroc",
  extrait:
    "Chers compatriotes, soyez les bienvenus sur le site officiel de notre ambassade.",
  message: "",
  photo_url: "/images/ambassadeur.webp",
};

export const getContact = () => getParam<ContactInfo>("contact", DEFAULT_CONTACT);
export const getBank = () =>
  getParam<CoordonneesBancaires>("coordonnees_bancaires", DEFAULT_BANK);
export const getHoraires = () => getParam<Horaires>("horaires", DEFAULT_HORAIRES);
export const getAmbassadeur = () =>
  getParam<Ambassadeur>("ambassadeur", DEFAULT_AMBASSADEUR);

/** Alerte consulaire active (bandeau). */
export async function getAlerteActive(): Promise<Alerte | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("alertes")
    .select("id, message, niveau, actif")
    .eq("actif", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return data ?? null;
}

/** Dernières actualités publiées. */
export async function getActualites(limit = 20): Promise<Actualite[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("actualites")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getActualite(slug: string): Promise<Actualite | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("actualites")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data ?? null;
}

/** Événements à venir (par défaut) ou tous. */
export async function getEvenements(limit = 20, upcomingOnly = true): Promise<Evenement[]> {
  const supabase = await createClient();
  let query = supabase
    .from("evenements")
    .select("*")
    .eq("published", true)
    .order("date_debut", { ascending: true })
    .limit(limit);
  if (upcomingOnly) {
    query = query.gte("date_debut", new Date().toISOString());
  }
  const { data } = await query;
  return data ?? [];
}

export async function getEvenement(slug: string): Promise<Evenement | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("evenements")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data ?? null;
}
