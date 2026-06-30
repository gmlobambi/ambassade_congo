import Link from "next/link";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { CitizenLogout } from "@/components/compte/CitizenLogout";
import { ResendConfirmation } from "@/components/compte/ResendConfirmation";

export const metadata = { title: "Mon espace" };

export default async function CompteLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Pages d'authentification (pas de session) : rendu simple
  if (!user) {
    return <>{children}</>;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, status, email_verified")
    .eq("id", user.id)
    .single();

  if (profile?.status === "disabled") {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-lg card p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-congo-red">Compte désactivé</h1>
          <p className="mt-3 text-ink/70">
            Votre compte a été désactivé par l'administration de l'ambassade. Pour toute question,
            veuillez contacter le service consulaire.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/contact" className="btn-primary">Contacter l'ambassade</Link>
            <CitizenLogout className="btn-outline" />
          </div>
        </div>
      </div>
    );
  }

  // Blocage de l'accès tant que l'email n'est pas confirmé
  // (sauf la page de confirmation elle-même, atteinte via le lien email).
  const pathname = (await headers()).get("x-pathname") ?? "";
  const isConfirmationPage = pathname.startsWith("/compte/confirmation");
  if (!isConfirmationPage && profile && !profile.email_verified) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-lg card p-8 text-center">
          <h1 className="font-display text-2xl font-bold">Confirmez votre adresse email</h1>
          <p className="mt-3 text-ink/70">
            Un email de confirmation a été envoyé à <strong>{user.email}</strong>. Cliquez sur le
            lien qu'il contient pour activer votre espace citoyen.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <ResendConfirmation email={user.email ?? ""} />
            <CitizenLogout className="btn-outline" />
          </div>
          <p className="mt-4 text-xs text-ink/45">
            Le lien expire dans 24 h. Pensez à vérifier vos courriers indésirables.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="border-b border-sand bg-cream-deep">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-4 text-sm">
            <Link href="/compte" className="font-semibold text-ink hover:text-congo-green">Mon espace</Link>
            <span className="text-ink/30">·</span>
            <span className="text-ink/60">Bonjour, {profile?.full_name ?? "citoyen"}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dossiers/nouveau" className="text-sm font-medium text-congo-green hover:underline">Déposer un dossier</Link>
            <CitizenLogout />
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
