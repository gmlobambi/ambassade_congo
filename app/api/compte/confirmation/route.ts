import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendEmail, emailLayout } from "@/lib/email";
import { baseUrlFromRequest } from "@/lib/url";

const btn = (href: string, label: string) =>
  `<p><a href="${href}" style="display:inline-block;background:#009543;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">${label}</a></p>`;

export async function POST(request: Request) {
  let email = "";
  try {
    email = String((await request.json()).email ?? "").trim();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (!email) return NextResponse.json({ ok: true }); // on ne révèle rien

  const supabase = await createClient();
  const { data: token } = await supabase.rpc("create_email_token", { p_email: email, p_type: "confirm" });

  if (token) {
    const link = `${baseUrlFromRequest(request)}/compte/confirmation?token=${token}`;
    await sendEmail({
      to: email,
      subject: "Confirmez votre compte — Ambassade du Congo au Maroc",
      html: emailLayout(
        "Confirmez votre adresse email",
        `<p>Bonjour,</p>
         <p>Merci d'avoir créé un compte sur le portail de l'Ambassade de la République du Congo au Maroc.
         Pour activer votre espace, confirmez votre adresse email :</p>
         ${btn(link, "Confirmer mon email")}
         <p style="font-size:12px;color:#8a8575">Ce lien expire dans 24 heures. Si vous n'êtes pas à l'origine de cette demande, ignorez cet email.</p>`,
      ),
    });
  }

  return NextResponse.json({ ok: true });
}
