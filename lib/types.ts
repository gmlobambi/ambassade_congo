export type Role = "citoyen" | "agent" | "admin";

export type Actualite = {
  id: string;
  slug: string;
  titre: string;
  categorie: string;
  extrait: string | null;
  contenu: string;
  image_url: string | null;
  videos: string[];
  images: string[];
  published: boolean;
  published_at: string | null;
  created_at: string;
};

export type Evenement = {
  id: string;
  slug: string;
  titre: string;
  description: string | null;
  lieu: string | null;
  date_debut: string;
  date_fin: string | null;
  image_url: string | null;
  published: boolean;
};

export type Alerte = {
  id: string;
  message: string;
  niveau: "info" | "warning" | "urgent";
  actif: boolean;
};

export type Enregistrement = {
  id: string;
  numero: string;
  nom: string;
  prenom: string;
  passeport: string;
  ville_maroc: string;
  email: string;
  telephone: string;
  raison_sejour: string;
  statut: string;
  created_at: string;
};

export type Dossier = {
  id: string;
  numero: string;
  type_service: string;
  nom: string;
  passeport: string;
  email: string;
  statut: string;
  mode_paiement: "virement" | "especes";
  created_at: string;
};

export type DossierEtape = {
  id: string;
  statut: string;
  note: string | null;
  created_at: string;
};

export type ContactInfo = {
  adresse: string;
  ville: string;
  telephone: string;
  email: string;
  whatsapp: string;
  maps: string;
};

export type CoordonneesBancaires = {
  banque: string;
  titulaire: string;
  iban: string;
  swift: string;
  rib: string;
};

export type Horaires = {
  consulaire: string;
  administratif: string;
  fermeture: string;
};

export type Ambassadeur = {
  nom: string;
  titre: string;
  extrait: string;
  message: string;
  photo_url: string | null;
};

export const STATUT_LABELS: Record<string, string> = {
  recu: "Reçu",
  en_cours: "En cours d'instruction",
  en_attente_piece: "En attente de pièce",
  en_attente_verification_paiement: "En attente de vérification du paiement",
  pret: "Prêt",
  cloture: "Clôturé",
  rejete: "Rejeté",
  en_attente_validation: "En attente de validation",
  valide: "Validé",
  expire: "Expiré",
};
