"use client";

/**
 * Convertit une image (jpg/png/webp…) en WebP côté navigateur, redimensionnée,
 * pour alléger le poids avant l'upload. Retourne un Blob WebP (ou l'original si échec).
 */
export async function toWebp(file: File, maxW = 1600, quality = 0.8): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxW / bitmap.width);
    const w = Math.round(bitmap.width * scale);
    const h = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, w, h);
    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/webp", quality),
    );
    return blob ?? file;
  } catch {
    return file; // format non décodable par le navigateur → on garde l'original
  }
}
