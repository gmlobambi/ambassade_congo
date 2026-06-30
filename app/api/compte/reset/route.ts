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
  if (!email) return NextResponse.json({ ok: true });

  const supabase = await createClient();
  const { data: token } = await supabase.rpc("create_email_token", { p_email: email, p_type: "reset" });

  if (token) {
    const link = `${baseUrlFromRequest(request)}/compte/nouveau-mot-de-passe?token=${token}`;
    await sendEmail({
      to: email,
      subject: "Réinitialisation de votre mot de passe — Ambassade du Congo au Maroc",
      html: emailLayout(
        "Réinitialisez votre mot de passe",
        `<p>Bonjour,</p>
         <p>Vous avez demandé à réinitialiser le mot de passe de votre espace citoyen. Cliquez sur le bouton ci-dessous :</p>
         ${btn(link, "Choisir un nouveau mot de passe")}
         <p style="font-size:12px;color:#8a8575">Ce lien expire dans 1 heure et ne peut être utilisé qu'une seule fois. Si vous n'êtes pas à l'origine de cette demande, ignorez cet email.</p>`,
      ),
    });
  }

  return NextResponse.json({ ok: true });
}
