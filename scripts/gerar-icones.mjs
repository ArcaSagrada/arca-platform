// Gera, a partir de assets/brand/arca-simbolo.svg (a Arca da Aliança):
//  - assets/brand/emblema.svg + emblema.png → emblema circular dourado (cartazes, redes sociais)
//  - assets/brand/logo.svg                  → ícone quadrado com fundo escuro (favicon)
//  - ícones PNG do site (PWA) e do app
//  - apps/web/public/arca-simbolo.svg       → símbolo usado nas páginas
//  - apps/web/src/lib/arca-svg.ts           → símbolo em PNG para a imagem de compartilhamento
// Uso: node scripts/gerar-icones.mjs
import sharp from "sharp";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const raiz = new URL("../", import.meta.url);
const caminho = (p) => fileURLToPath(new URL(p, raiz));

const simbolo = readFileSync(caminho("assets/brand/arca-simbolo.svg"), "utf8");
const interno = simbolo.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");

/* ---------------- Emblema circular ---------------- */
const C = 250; // centro
// Larguras aproximadas (em "em") de maiúsculas em fonte com serifa clássica
const LARGURA = { " ": 0.32, "·": 0.32, I: 0.36, J: 0.42, M: 0.9, W: 0.95 };
function textoEmArco(texto, r, tamanho, espaco, embaixo) {
  const chars = [...texto];
  const larg = chars.map((ch) => ((LARGURA[ch] ?? 0.7) * tamanho + espaco) / r); // radianos
  const total = larg.reduce((a, b) => a + b, 0);
  let acc = -total / 2;
  return chars
    .map((ch, i) => {
      const meio = acc + larg[i] / 2;
      acc += larg[i];
      const graus = (meio * 180) / Math.PI;
      const rot = embaixo ? -graus : graus;
      const y = embaixo ? C + r : C - r;
      const esc = ch === "&" ? "&amp;" : ch;
      return `<text x="${C}" y="${y}" transform="rotate(${rot.toFixed(2)} ${C} ${C})">${esc}</text>`;
    })
    .join("");
}
const raios = Array.from({ length: 36 }, (_, i) => {
  const a = (i * 10 * Math.PI) / 180;
  return `M ${C} 205 L ${(C + Math.cos(a) * 190).toFixed(1)} ${(205 + Math.sin(a) * 190).toFixed(1)}`;
}).join(" ");

const montarEmblema = (fonte) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
  <defs>
    <radialGradient id="eFundo" cx=".5" cy=".42" r=".6">
      <stop offset="0" stop-color="#5E1C17"/>
      <stop offset=".55" stop-color="#2E0D0B"/>
      <stop offset="1" stop-color="#170605"/>
    </radialGradient>
    <linearGradient id="eOuro" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF0C2"/>
      <stop offset=".45" stop-color="#E3B23C"/>
      <stop offset="1" stop-color="#A06F14"/>
    </linearGradient>
    <linearGradient id="eAnel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F6DA8A"/>
      <stop offset=".3" stop-color="#B9861F"/>
      <stop offset=".55" stop-color="#FFF0C2"/>
      <stop offset=".8" stop-color="#A9781A"/>
      <stop offset="1" stop-color="#E3B23C"/>
    </linearGradient>
    <radialGradient id="eHalo" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F7E08A" stop-opacity=".45"/>
      <stop offset="1" stop-color="#F7E08A" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="eMiolo"><circle cx="${C}" cy="${C}" r="176"/></clipPath>
  </defs>
  <circle cx="${C}" cy="${C}" r="246" fill="url(#eFundo)"/>
  <circle cx="${C}" cy="${C}" r="236" fill="none" stroke="url(#eAnel)" stroke-width="9"/>
  <circle cx="${C}" cy="${C}" r="222" fill="none" stroke="url(#eAnel)" stroke-width="1.5"/>
  <circle cx="${C}" cy="${C}" r="176" fill="none" stroke="url(#eAnel)" stroke-width="2"/>
  <g clip-path="url(#eMiolo)">
    <path d="${raios}" stroke="#E3B23C" stroke-opacity=".18" stroke-width="5"/>
    <circle cx="${C}" cy="200" r="120" fill="url(#eHalo)"/>
  </g>
  <g ${fonte} font-weight="700" fill="url(#eOuro)" text-anchor="middle">
    <g font-size="16">${textoEmArco("IGREJA EVANGÉLICA · MOVIMENTO PENTECOSTAL", 194, 16, 2.2, false)}</g>
    <g font-size="14">${textoEmArco("ONDE A PRESENÇA DE DEUS HABITA", 207, 14, 2.6, true)}</g>
  </g>
  <g fill="url(#eOuro)">
    <path d="M${C - 199} ${C} l7 -7 7 7 -7 7z"/>
    <path d="M${C + 185} ${C} l7 -7 7 7 -7 7z"/>
  </g>
  <g transform="translate(${C - 140} 44) scale(${(280 / 512).toFixed(4)})">${interno}</g>
  <text x="${C}" y="309" ${fonte} font-size="35" font-weight="700" letter-spacing="1" text-anchor="middle" fill="url(#eOuro)">ARCA SAGRADA</text>
  <g stroke="url(#eOuro)" stroke-width="1.5">
    <path d="M${C - 80} 326 H${C - 12} M${C + 12} 326 H${C + 80}"/>
  </g>
  <path d="M${C} 320 l6 6 -6 6 -6 -6z" fill="url(#eOuro)"/>
</svg>
`;
const emblema = montarEmblema(`font-family="Cinzel, 'Trajan Pro', Georgia, serif"`);
// Versão para a página: usa a fonte Cinzel carregada pelo site
const emblemaWeb = montarEmblema(`style="font-family: var(--font-cinzel), Cinzel, Georgia, serif"`);
writeFileSync(caminho("assets/brand/emblema.svg"), emblema);
copyFileSync(caminho("assets/brand/emblema.svg"), caminho("apps/web/public/emblema.svg"));
await sharp(Buffer.from(emblema), { density: 400 }).resize(1500, 1500).png().toFile(caminho("assets/brand/emblema.png"));
console.log("✓ assets/brand/emblema.svg / emblema.png");

/* ---------------- Ícone quadrado (favicon) ---------------- */
// A arca ocupa y≈160–406 no símbolo: amplia e centraliza para ficar legível em 16–32px
const escala = 1.05;
const deslocX = (256 - 256 * escala).toFixed(1);
const deslocY = (256 - 283 * escala).toFixed(1);
const icone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="fundo" cx=".5" cy=".4" r=".75">
      <stop offset="0" stop-color="#5E1C17"/>
      <stop offset=".6" stop-color="#2E0D0B"/>
      <stop offset="1" stop-color="#170605"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#fundo)"/>
  <g transform="translate(${deslocX} ${deslocY}) scale(${escala})">${interno}</g>
</svg>
`;
writeFileSync(caminho("assets/brand/logo.svg"), icone);
copyFileSync(caminho("assets/brand/logo.svg"), caminho("apps/web/public/logo.svg"));
copyFileSync(caminho("assets/brand/arca-simbolo.svg"), caminho("apps/web/public/arca-simbolo.svg"));

/* ---------------- Símbolo para a imagem de compartilhamento ---------------- */
mkdirSync(caminho("apps/web/src/lib"), { recursive: true });
const emblemaPng = await sharp(Buffer.from(emblema), { density: 300 }).resize(440, 440).png().toBuffer();
const simboloPng = await sharp(Buffer.from(simbolo), { density: 300 }).resize(520, 520).png().toBuffer();
writeFileSync(
  caminho("apps/web/src/lib/arca-svg.ts"),
  `// Gerado por scripts/gerar-icones.mjs — não edite à mão.\n` +
    `/** Símbolo da Arca em PNG (data URI), para a imagem de compartilhamento. */\n` +
    `/** Emblema circular (SVG inline), com a fonte Cinzel do site. */\n` +
    `export const EMBLEMA_SVG = ${JSON.stringify(emblemaWeb)};\n` +
    `/** Emblema em PNG (data URI), para a imagem de compartilhamento. */\n` +
    `export const EMBLEMA_PNG = "data:image/png;base64,${emblemaPng.toString("base64")}";\n` +
    `export const ARCA_SIMBOLO_PNG = "data:image/png;base64,${simboloPng.toString("base64")}";\n`,
);

/* ---------------- PNGs ---------------- */
// Ícones grandes: emblema sobre fundo preto. Ícones pequenos: só a arca (legível em 16–64px).
const emblemaQuadrado = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><rect width="500" height="500" fill="#170605"/>${emblema.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "")}</svg>`;
const alvos = [
  ["apps/web/public/icons/icon-192.png", 192, emblemaQuadrado],
  ["apps/web/public/icons/icon-512.png", 512, emblemaQuadrado],
  ["apps/web/src/app/apple-icon.png", 180, emblemaQuadrado],
  ["apps/mobile/assets/icon.png", 1024, emblemaQuadrado],
  ["apps/mobile/assets/splash-icon.png", 1024, emblema],
  ["apps/mobile/assets/favicon.png", 48, icone],
];
for (const [destino, tamanho, svg] of alvos) {
  await sharp(Buffer.from(svg), { density: 300 }).resize(tamanho, tamanho).png().toFile(caminho(destino));
  console.log("✓", destino);
}

/* ---------------- Ícone da aba do navegador ---------------- */
// icon.svg: a arca, nítida em qualquer tamanho (navegadores modernos)
copyFileSync(caminho("assets/brand/logo.svg"), caminho("apps/web/src/app/icon.svg"));
console.log("✓ apps/web/src/app/icon.svg");
// favicon.ico (16, 32 e 48 px, com PNG embutido): navegadores antigos e buscadores
const tamanhosIco = [16, 32, 48];
const pngsIco = await Promise.all(
  tamanhosIco.map((t) => sharp(Buffer.from(icone), { density: 300 }).resize(t, t).png().toBuffer()),
);
const cabecalho = Buffer.alloc(6 + 16 * pngsIco.length);
cabecalho.writeUInt16LE(0, 0); // reservado
cabecalho.writeUInt16LE(1, 2); // tipo: ícone
cabecalho.writeUInt16LE(pngsIco.length, 4);
let deslocamento = cabecalho.length;
pngsIco.forEach((png, i) => {
  const e = 6 + 16 * i;
  cabecalho.writeUInt8(tamanhosIco[i], e); // largura
  cabecalho.writeUInt8(tamanhosIco[i], e + 1); // altura
  cabecalho.writeUInt16LE(1, e + 4); // planos
  cabecalho.writeUInt16LE(32, e + 6); // bits por pixel
  cabecalho.writeUInt32LE(png.length, e + 8);
  cabecalho.writeUInt32LE(deslocamento, e + 12);
  deslocamento += png.length;
});
writeFileSync(caminho("apps/web/src/app/favicon.ico"), Buffer.concat([cabecalho, ...pngsIco]));
console.log("✓ apps/web/src/app/favicon.ico");
