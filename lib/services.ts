/**
 * Catalogue des services consulaires (approche data-driven).
 * Une seule page modèle (components/ServicePage.tsx) rend chacun de ces services.
 */
export type ServiceDef = {
  slug: string; // chemin sous /consulaire
  titre: string;
  categorie: string;
  icon: string; // emoji décoratif (remplaçable par un SVG)
  resume: string;
  intro: string;
  pieces: string[];
  delai: string;
  frais: string;
  procedure: string;
};

export const SERVICES: ServiceDef[] = [
  {
    slug: "passeport",
    titre: "Passeport",
    categorie: "Documents de voyage",
    icon: "passport",
    resume: "Demande et renouvellement de passeport congolais.",
    intro:
      "L'ambassade traite les demandes d'établissement et de renouvellement de passeport pour les ressortissants congolais résidant au Maroc.",
    pieces: [
      "Formulaire de demande dûment rempli",
      "Ancien passeport (en cas de renouvellement)",
      "Acte de naissance ou pièce d'état civil",
      "Deux photos d'identité récentes (fond blanc)",
      "Justificatif de résidence au Maroc",
      "Preuve de paiement des frais consulaires",
    ],
    delai: "4 à 8 semaines selon la production à Brazzaville",
    frais: "Selon le barème consulaire en vigueur",
    procedure:
      "Constituez votre dossier, réglez les frais (virement ou espèces à l'ambassade), puis déposez votre demande en ligne ou prenez rendez-vous.",
  },
  {
    slug: "visa/tourisme",
    titre: "Visa de tourisme",
    categorie: "Visas",
    icon: "visa",
    resume: "Visa tourisme pour se rendre en République du Congo.",
    intro:
      "Le visa de tourisme permet aux ressortissants marocains et étrangers résidant au Maroc de se rendre au Congo pour un séjour touristique.",
    pieces: [
      "Passeport valable au moins 6 mois",
      "Formulaire de demande de visa rempli",
      "Deux photos d'identité récentes",
      "Réservation d'hôtel ou attestation d'hébergement",
      "Billet d'avion aller-retour",
      "Certificat international de vaccination (fièvre jaune)",
    ],
    delai: "48 à 72 heures ouvrées",
    frais: "Selon la durée et le type d'entrée (simple / multiple)",
    procedure:
      "Déposez votre demande complète, réglez les frais consulaires, puis suivez l'instruction de votre dossier en ligne.",
  },
  {
    slug: "visa/affaires",
    titre: "Visa d'affaires",
    categorie: "Visas",
    icon: "visa",
    resume: "Visa pour missions professionnelles et commerciales au Congo.",
    intro:
      "Le visa d'affaires s'adresse aux professionnels se rendant au Congo dans le cadre de missions, réunions ou activités commerciales.",
    pieces: [
      "Passeport valable au moins 6 mois",
      "Formulaire de demande rempli",
      "Lettre d'invitation d'une entreprise ou institution congolaise",
      "Attestation de l'employeur ou registre du commerce",
      "Deux photos d'identité récentes",
      "Certificat international de vaccination (fièvre jaune)",
    ],
    delai: "48 à 72 heures ouvrées",
    frais: "Selon la durée et le type d'entrée",
    procedure:
      "Joignez la lettre d'invitation, réglez les frais consulaires puis déposez votre dossier en ligne.",
  },
  {
    slug: "visa/transit",
    titre: "Visa de transit",
    categorie: "Visas",
    icon: "visa",
    resume: "Visa de transit pour un passage par le territoire congolais.",
    intro:
      "Le visa de transit permet un passage de courte durée par le Congo à destination d'un pays tiers.",
    pieces: [
      "Passeport valable au moins 6 mois",
      "Formulaire de demande rempli",
      "Visa du pays de destination finale",
      "Billet de continuation",
      "Une photo d'identité récente",
    ],
    delai: "24 à 48 heures ouvrées",
    frais: "Tarif transit réduit selon le barème en vigueur",
    procedure:
      "Présentez votre billet de continuation et le visa de destination, réglez les frais puis déposez votre demande.",
  },
  {
    slug: "etat-civil/acte-naissance",
    titre: "Acte de naissance",
    categorie: "État civil",
    icon: "etat-civil",
    resume: "Établissement et transcription d'acte de naissance.",
    intro:
      "L'ambassade procède à l'établissement, la transcription et la délivrance de copies d'actes de naissance pour les ressortissants congolais.",
    pieces: [
      "Déclaration de naissance ou acte original",
      "Copie du passeport des parents",
      "Justificatif de filiation",
      "Justificatif de résidence au Maroc",
    ],
    delai: "1 à 3 semaines",
    frais: "Selon le barème consulaire",
    procedure:
      "Déposez les pièces justificatives, réglez les frais (virement ou espèces) puis suivez votre dossier en ligne.",
  },
  {
    slug: "etat-civil/acte-mariage",
    titre: "Acte de mariage",
    categorie: "État civil",
    icon: "etat-civil",
    resume: "Transcription et délivrance d'acte de mariage.",
    intro:
      "L'ambassade transcrit et délivre les actes de mariage des ressortissants congolais mariés au Maroc ou à l'étranger.",
    pieces: [
      "Acte de mariage original",
      "Copie des passeports des époux",
      "Justificatif de résidence au Maroc",
      "Deux témoins le cas échéant",
    ],
    delai: "1 à 3 semaines",
    frais: "Selon le barème consulaire",
    procedure:
      "Présentez l'acte original, réglez les frais consulaires puis déposez votre dossier en ligne.",
  },
  {
    slug: "etat-civil/acte-deces",
    titre: "Acte de décès",
    categorie: "État civil",
    icon: "etat-civil",
    resume: "Transcription d'acte de décès et assistance.",
    intro:
      "L'ambassade établit et transcrit les actes de décès et accompagne les familles dans les démarches de rapatriement.",
    pieces: [
      "Certificat de décès délivré par les autorités marocaines",
      "Copie du passeport du défunt",
      "Pièce d'identité du déclarant",
      "Justificatif de lien avec le défunt",
    ],
    delai: "Traitement prioritaire",
    frais: "Selon le barème consulaire",
    procedure:
      "Contactez le service consulaire qui vous accompagnera dans l'ensemble des démarches.",
  },
  {
    slug: "legalisation",
    titre: "Légalisation de documents",
    categorie: "Légalisation",
    icon: "legalisation",
    resume: "Authentification et légalisation de documents officiels.",
    intro:
      "La légalisation atteste de l'authenticité d'une signature et de la qualité du signataire sur un document destiné au Congo ou au Maroc.",
    pieces: [
      "Document original à légaliser",
      "Copie du document",
      "Pièce d'identité du demandeur",
      "Preuve de paiement des frais",
    ],
    delai: "2 à 5 jours ouvrés",
    frais: "Par document, selon le barème consulaire",
    procedure:
      "Présentez le document original, réglez les frais (virement ou espèces) puis déposez votre demande en ligne.",
  },
  {
    slug: "procuration",
    titre: "Procuration",
    categorie: "Actes notariés",
    icon: "procuration",
    resume: "Établissement de procuration consulaire.",
    intro:
      "L'ambassade établit des procurations permettant à un tiers d'agir en votre nom pour des démarches au Congo.",
    pieces: [
      "Pièce d'identité du mandant",
      "Pièce d'identité du mandataire",
      "Objet détaillé de la procuration",
      "Justificatif de résidence au Maroc",
    ],
    delai: "2 à 5 jours ouvrés",
    frais: "Selon le barème consulaire",
    procedure:
      "Précisez l'objet de la procuration, réglez les frais consulaires puis déposez votre demande.",
  },
];

export function getService(slug: string): ServiceDef | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
