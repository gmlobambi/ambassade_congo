import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AlertBanner } from "@/components/AlertBanner";
import { getAlerteActive } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const display = Space_Grotesk({
  variable: "--font-display-src",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Ambassade de la République du Congo au Maroc",
    template: "%s · Ambassade du Congo au Maroc",
  },
  description:
    "Site officiel de l'Ambassade de la République du Congo (Congo-Brazzaville) auprès du Royaume du Maroc. Services consulaires, enregistrement des ressortissants, actualités et informations.",
  // Le favicon est géré par app/icon.png et app/apple-icon.png (convention Next, générés depuis les armoiries).
  openGraph: {
    title: "Ambassade de la République du Congo au Maroc",
    description:
      "Services consulaires en ligne, enregistrement des ressortissants et actualités officielles.",
    type: "website",
    locale: "fr_FR",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = (await headers()).get("x-pathname") ?? "";
  const isAdmin = pathname.startsWith("/admin");
  const alerte = isAdmin ? null : await getAlerteActive();

  return (
    <html
      lang="fr"
      className={`${inter.variable} ${display.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream">
        {alerte && <AlertBanner alerte={alerte} />}
        {!isAdmin && <Navbar />}
        <main className="flex-1">{children}</main>
        {!isAdmin && <Footer />}
      </body>
    </html>
  );
}
