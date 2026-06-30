import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendEmail, emailLayout } from "@/lib/email";
import { getContact } from "@/lib/data";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const nom = String(body.nom ?? "").trim();
  const email = String(body.email ?? "").trim();
  const messageTxt = String(body.message ?? "").trim();
  const objet = body.objet ? String(body.objet).trim() : null;

  if (!nom || !email || !messageTxt) {
    return NextResponse.json({ error: "Nom, email et message sont obligatoires." }, { status: 400 });
  }

  const supabase = await createClient();
  const { error } = await supabase.from("messages_contact").insert({
    nom,
    email: email.toLowerCase(),
    objet,
    message: messageTxt,
  });

  if (error) {
    console.error("[contact] insertion échouée :", error.message);
    return NextResponse.json({ error: "Envoi impossible. Veuillez réessayer." }, { status: 500 });
  }

  // Notification interne (non bloquant)
  const contact = await getContact();
  await sendEmail({
    to: contact.email,
    subject: `Nouveau message de contact${objet ? ` — ${objet}` : ""}`,
    html: emailLayout(
      "Nouveau message reçu",
      `<p><strong>De :</strong> ${nom} (${email})</p>
       ${objet ? `<p><strong>Objet :</strong> ${objet}</p>` : ""}
       <p><strong>Message :</strong></p><p>${messageTxt.replace(/\n/g, "<br/>")}</p>`,
    ),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
