import { PDFDocument, StandardFonts, rgb, PDFFont, PDFPage } from "pdf-lib";

export type RecuData = {
  numero: string;
  type_service: string;
  nom: string;
  email: string;
  mode_paiement: "virement" | "especes";
  montant?: number | null;
  date: string;
};

function wrap(page: PDFPage, text: string, x: number, y: number, maxW: number, font: PDFFont, size: number, color: ReturnType<typeof rgb>) {
  const words = text.split(" ");
  let line = "";
  let cursorY = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(test, size) > maxW) {
      page.drawText(line, { x, y: cursorY, size, font, color });
      cursorY -= size + 4;
      line = w;
    } else {
      line = test;
    }
  }
  if (line) page.drawText(line, { x, y: cursorY, size, font, color });
  return cursorY;
}

/** Génère un récépissé de dépôt de dossier au format PDF (Uint8Array). */
export async function genereRecuPDF(d: RecuData): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]); // A4
  const { width, height } = page.getSize();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const green = rgb(0, 0.584, 0.262);
  const gold = rgb(0.969, 0.776, 0);
  const red = rgb(0.863, 0.141, 0.122);
  const ink = rgb(0.08, 0.075, 0.06);
  const grey = rgb(0.42, 0.42, 0.42);

  const m = 48;
  const usable = width - m * 2;

  // Bande tricolore
  const seg = usable / 3;
  const barY = height - m;
  page.drawRectangle({ x: m, y: barY, width: seg, height: 10, color: green });
  page.drawRectangle({ x: m + seg, y: barY, width: seg, height: 10, color: gold });
  page.drawRectangle({ x: m + 2 * seg, y: barY, width: seg, height: 10, color: red });

  let y = height - m - 36;
  page.drawText("AMBASSADE DE LA REPUBLIQUE DU CONGO AU MAROC", { x: m, y, size: 13, font: bold, color: ink });
  y -= 18;
  page.drawText("Recepisse de depot de dossier consulaire", { x: m, y, size: 11, font, color: green });
  y -= 46;

  page.drawText("NUMERO DE DOSSIER", { x: m, y, size: 9, font: bold, color: grey });
  y -= 22;
  page.drawText(d.numero, { x: m, y, size: 22, font: bold, color: green });
  y -= 44;

  const rows: [string, string][] = [
    ["Type de service", d.type_service],
    ["Nom du demandeur", d.nom],
    ["Email", d.email],
    ["Mode de paiement", d.mode_paiement === "especes" ? "Especes a l'ambassade" : "Virement bancaire"],
  ];
  if (d.montant) rows.push(["Montant paye", `${d.montant} MAD`]);
  rows.push(["Date de depot", d.date]);
  rows.push(["Statut", "Recu - en attente de traitement"]);

  for (const [k, v] of rows) {
    page.drawText(`${k} :`, { x: m, y, size: 10, font: bold, color: ink });
    page.drawText(v, { x: m + 160, y, size: 10, font, color: ink });
    y -= 22;
  }

  y -= 24;
  page.drawLine({ start: { x: m, y: y + 12 }, end: { x: width - m, y: y + 12 }, thickness: 0.5, color: rgb(0.85, 0.82, 0.74) });
  const note =
    "Ce recepisse atteste le depot de votre dossier aupres de l'Ambassade du Congo au Maroc. Conservez le numero pour suivre l'avancement en ligne. Aucun dossier n'est instruit avant validation du paiement par un agent consulaire.";
  wrap(page, note, m, y, usable, font, 9, grey);

  page.drawText("Unite  -  Travail  -  Progres", { x: m, y: 52, size: 9, font: bold, color: green });
  page.drawText(`Document genere le ${d.date}`, { x: m, y: 38, size: 8, font, color: grey });

  return await pdf.save();
}
