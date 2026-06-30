/** Génère un identifiant du type PREFIX-AAAA-XXXX (XXXX alphanumérique). */
export function genNumero(prefix: string): string {
  const year = new Date().getFullYear();
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans caractères ambigus
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `${prefix}-${year}-${code}`;
}
