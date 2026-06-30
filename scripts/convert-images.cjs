const sharp = require("sharp");
const fs = require("fs");
const dir = "public/images/";

const jobs = [
  ["gal1.jpg", "gal1.webp", 1600, 74],
  ["gal2.jpeg", "gal2.webp", 1600, 74],
  ["gal3.avif", "gal3.webp", 1600, 74],
  ["gal4.jpg", "gal4.webp", 1600, 74],
  ["Ambassadeur.jpeg", "ambassadeur.webp", 900, 80],
  ["carte_cg.png", "carte_cg.webp", 1100, 82],
];

(async () => {
  for (const [src, out, w, q] of jobs) {
    await sharp(dir + src)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: q })
      .toFile(dir + out);
    const a = fs.statSync(dir + src).size;
    const b = fs.statSync(dir + out).size;
    console.log(`${out.padEnd(20)} ${(a / 1024 | 0)}KB -> ${(b / 1024 | 0)}KB`);
  }
})();
