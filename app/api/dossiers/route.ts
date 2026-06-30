import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { genNumero } from "@/lib/numero";
import { sendEmail, emailLayout } from "@/lib/email";
import { genereRecuPDF } from "@/lib/pdf";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const nom = String(body.nom ?? "").trim();
  const passeport = String(body.passeport ?? "").trim();
  const email = String(body.email ?? "").trim();
  const type_service = String(body.type_service ?? "").trim();
  const mode_paiement = body.mode_paiement === "especes" ? "especes" : "virement";
  const preuvePath = body.preuve_path ? String(body.preuve_path) : null;
  const montant = body.montant_paye ? Number(body.montant_paye) : null;

  if (!nom || !passeport || !email || !type_service) {
    return NextResponse.json(
      { error: "Nom, passeport, email et type de service sont obligatoires." },
      { status: 400 },
    );
  }
  if (body.declaration !== true) {
    return NextResponse.json({ error: "Vous devez certifier l'exactitude des informations." }, { status: 400 });
  }

  // Espèces : reçu au guichet → statut "reçu". Virement : en attente de vérification du paiement.
  const statut = mode_paiement === "especes" ? "recu" : "en_attente_verification_paiement";

  const supabase = await createClient();
  // L'id est généré côté serveur : l'anon ne peut pas relire la ligne (RLS staff/propriétaire).
  let numero = genNumero("DOSS");
  let dossierId = crypto.randomUUID();
  let lastError: string | null = null;

  for (let attempt = 0; attempt < 3; attempt++) {
    const { error } = await supabase.from("dossiers").insert({
      id: dossierId,
      numero,
      type_service,
      nom,
      passeport,
      email: email.toLowerCase(),
      telephone: body.telephone ? String(body.telephone).trim() : null,
      statut,
      mode_paiement,
      montant_paye: montant,
    });
    if (!error) {
      lastError = null;
      break;
    }
    lastError = error.message;
    if (error.code === "23505") {
      numero = genNumero("DOSS");
      dossierId = crypto.randomUUID();
      continue;
    }
    break;
  }

  if (lastError) {
    console.error("[dossiers] insertion échouée :", lastError);
    return NextResponse.json({ error: "Dépôt impossible. Veuillez réessayer." }, { status: 500 });
  }

  // Lien de la preuve de paiement uploadée (le fichier est déjà dans le bucket privé)
  if (preuvePath) {
    await supabase.from("documents_dossier").insert({
      dossier_id: dossierId,
      nom_fichier: preuvePath.split("/").pop() ?? preuvePath,
      type_doc: "preuve_paiement",
      storage_path: preuvePath,
    });
  }

  // Étape initiale de la chronologie
  await supabase.from("dossier_etapes").insert({
    dossier_id: dossierId,
    statut,
    note:
      mode_paiement === "especes"
        ? "Dossier reçu. Paiement en espèces à régler/réglé au guichet."
        : "Dossier reçu. Preuve de virement en attente de vérification.",
  });

  // Récépissé PDF
  const dateStr = new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
  const pdfBytes = await genereRecuPDF({
    numero,
    type_service,
    nom,
    email,
    mode_paiement,
    montant,
    date: dateStr,
  });
  const pdfBase64 = Buffer.from(pdfBytes).toString("base64");

  // Email de confirmation avec le récépissé en pièce jointe (inscrits comme non-inscrits)
  await sendEmail({
    to: email,
    subject: `Dépôt de dossier consulaire — ${numero}`,
    html: emailLayout(
      "Votre dossier a bien été déposé",
      `<p>Bonjour ${nom},</p>
       <p>Votre dossier (<strong>${type_service}</strong>) a été enregistré sous le numéro :</p>
       <p style="font-size:20px;font-weight:bold;color:#009543">${numero}</p>
       <p>Mode de paiement : <strong>${mode_paiement === "especes" ? "Espèces à l'ambassade" : "Virement bancaire"}</strong>.</p>
       <p>Vous trouverez votre <strong>récépissé en pièce jointe (PDF)</strong>. Suivez l'avancement de votre dossier en ligne avec ce numéro.</p>`,
    ),
    attachments: [{ filename: `recepisse-${numero}.pdf`, content: pdfBase64 }],
  });

  return NextResponse.json({ numero, recu: pdfBase64 }, { status: 201 });
}
