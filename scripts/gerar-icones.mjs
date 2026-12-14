// Gera os ícones PNG do site (PWA) e do app a partir de assets/brand/logo.svg.
// Uso: node scripts/gerar-icones.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const svg = readFileSync(new URL("../assets/brand/logo.svg", import.meta.url));
const alvos = [
  ["apps/web/public/icons/icon-192.png", 192],
  ["apps/web/public/icons/icon-512.png", 512],
  ["apps/web/public/icons/apple-touch-icon.png", 180],
  ["apps/web/src/app/icon.png", 64],
  ["apps/mobile/assets/icon.png", 1024],
  ["apps/mobile/assets/splash-icon.png", 1024],
  ["apps/mobile/assets/favicon.png", 48],
];

for (const [destino, tamanho] of alvos) {
  await sharp(svg, { density: 300 }).resize(tamanho, tamanho).png().toFile(destino);
  console.log("✓", destino);
}
