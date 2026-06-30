import { Resend } from "resend";

type Attachment = { filename: string; content: string }; // content = base64
type SendArgs = { to: string; subject: string; html: string; attachments?: Attachment[] };

/**
 * Envoie un email via Resend. Si RESEND_API_KEY est absent, l'email est
 * seulement journalisé (comportement non bloquant pour le développement).
 */
export async function sendEmail({ to, subject, html, attachments }: SendArgs): Promise<{ sent: boolean }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`[email] RESEND_API_KEY absent — email non envoyé : « ${subject} » → ${to}`);
    return { sent: false };
  }
  try {
    const resend = new Resend(key);
    await resend.emails.send({
      from: process.env.RESEND_FROM ?? "onboarding@resend.dev",
      to,
      subject,
      html,
      attachments: attachments?.map((a) => ({ filename: a.filename, content: a.content })),
    });
    return { sent: true };
  } catch (err) {
    console.error("[email] échec d'envoi :", err);
    return { sent: false };
  }
}

/** Gabarit HTML institutionnel simple. */
export function emailLayout(title: string, body: string): string {
  return `<!doctype html><html lang="fr"><body style="margin:0;background:#fbf8f1;font-family:Arial,Helvetica,sans-serif;color:#14130f">
    <div style="max-width:560px;margin:0 auto;padding:24px">
      <div style="height:6px;background:linear-gradient(to right,#009543 0 33.33%,#f7c600 33.33% 66.66%,#dc241f 66.66%);border-radius:6px"></div>
      <div style="background:#fff;border:1px solid #e8dec9;border-radius:14px;padding:28px;margin-top:14px">
        <h1 style="font-size:18px;margin:0 0 16px">${title}</h1>
        ${body}
      </div>
      <p style="font-size:12px;color:#8a8575;text-align:center;margin-top:18px">
        Ambassade de la République du Congo au Royaume du Maroc<br/>Unité · Travail · Progrès
      </p>
    </div></body></html>`;
}
