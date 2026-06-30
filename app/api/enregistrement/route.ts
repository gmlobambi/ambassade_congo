import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { genNumero } from "@/lib/numero";
import { sendEmail, emailLayout } from "@/lib/email";

const REQUIRED = [
  "nom",
  "prenom",
  "passeport",
  "passeport_exp",
  "ville_maroc",
  "adresse_maroc",
  "raison_sejour",
  "date_arrivee",
  "telephone",
  "email",
] as const;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Validation des champs obligatoires
  for (const field of REQUIRED) {
    if (!body[field] || String(body[field]).trim() === "") {
      return NextResponse.json(
        { error: `Le champ « ${field} » est obligatoire.` },
        { status: 400 },
      );
    }
  }
  if (body.declaration !== true) {
    return NextResponse.json(
      { error: "Vous devez certifier l'exactitude des informations." },
      { status: 400 },
    );
  }

  const supabase = await createClient();

  const record = {
    numero: genNumero("ENRG"),
    nom: String(body.nom).trim(),
    prenom: String(body.prenom).trim(),
    passeport: String(body.passeport).trim(),
    passeport_exp: body.passeport_exp,
    ville_maroc: String(body.ville_maroc),
    adresse_maroc: String(body.adresse_maroc).trim(),
    raison_sejour: String(body.raison_sejour),
    date_arrivee: body.date_arrivee,
    duree_sejour: body.duree_sejour ? String(body.duree_sejour) : null,
    telephone: String(body.telephone).trim(),
    email: String(body.email).trim().toLowerCase(),
    situation_fam: body.situation_fam ? String(body.situation_fam) : null,
    nb_charges: Number(body.nb_charges) || 0,
    urgence_contact: body.urgence_contact ? String(body.urgence_contact) : null,
    statut: "en_attente_validation" as const,
  };

  // Insertion (avec une nouvelle tentative en cas de collision de numéro)
  let numero = record.numero;
  let lastError: string | null = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const { error } = await supabase
      .from("enregistrements")
      .insert({ ...record, numero });
    if (!error) {
      lastError = null;
      break;
    }
    lastError = error.message;
    if (error.code === "23505") {
      numero = genNumero("ENRG"); // collision unique → on régénère
      continue;
    }
    break;
  }

  if (lastError) {
    console.error("[enregistrement] insertion échouée :", lastError);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'enregistrement. Veuillez réessayer." },
      { status: 500 },
    );
  }

  // Email de confirmation (non bloquant)
  await sendEmail({
    to: record.email,
    subject: `Confirmation d'enregistrement consulaire — ${numero}`,
    html: emailLayout(
      "Votre enregistrement a bien été reçu",
      `<p>Bonjour ${record.prenom} ${record.nom},</p>
       <p>Votre demande d'enregistrement consulaire auprès de l'Ambassade du Congo au Maroc
       a bien été enregistrée. Votre numéro d'enregistrement est :</p>
       <p style="font-size:20px;font-weight:bold;color:#009543">${numero}</p>
       <p>Conservez ce numéro. Votre dossier est <strong>en attente de validation</strong>
       par un agent consulaire. Vous serez informé(e) de toute évolution.</p>
       <p>Cordialement,<br/>Le service consulaire</p>`,
    ),
  });

  return NextResponse.json({ numero }, { status: 201 });
}
