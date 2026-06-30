const sharp = require("sharp");
const src = "public/images/armoiries-congo.jpg";

(async () => {
  // Icône principale (Next émet <link rel="icon"> automatiquement depuis app/icon.png)
  await sharp(src)
    .resize(256, 256, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile("app/icon.png");

  // Icône Apple
  await sharp(src)
    .resize(180, 180, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile("app/apple-icon.png");

  console.log("app/icon.png + app/apple-icon.png générés depuis les armoiries");
})();
