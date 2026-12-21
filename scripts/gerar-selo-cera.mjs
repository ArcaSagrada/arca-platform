// Gera apps/web/public/selo-cera.svg: o brasão da Arca Sagrada como selo de cera.
// Usa o próprio emblema (mesmo texto e mesma Arca) como molde de relevo:
// as partes claras do emblema viram partes altas na cera.
// Uso: node scripts/gerar-selo-cera.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const raiz = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const emblema = readFileSync(raiz("apps/web/public/emblema.svg"), "utf8");
// o emblema entra como <svg> aninhado (os ids dele não colidem com os daqui)
const emblemaInterno = emblema
  .replace(/<\?xml[^>]*>\s*/, "")
  .replace(/<svg\b/, '<svg x="62" y="62" width="476" height="476"');

// ---------- contorno irregular da cera (determinístico) ----------
const C = 300;
const pontos = [];
const N = 180;
for (let i = 0; i < N; i++) {
  const a = (i / N) * Math.PI * 2;
  const r =
    272 +
    9 * Math.sin(3 * a + 0.6) +
    6 * Math.sin(5 * a + 2.1) +
    4 * Math.sin(8 * a + 0.3) +
    2.5 * Math.sin(13 * a + 1.7) +
    // duas "escorridas" de cera
    16 * Math.exp(-((a - 0.9) ** 2) / 0.02) +
    11 * Math.exp(-((a - 3.9) ** 2) / 0.015);
  pontos.push([C + r * Math.cos(a), C + r * Math.sin(a)]);
}
// curva suave (Catmull-Rom → Bézier)
const f = (v) => v.toFixed(1);
let d = `M${f(pontos[0][0])} ${f(pontos[0][1])}`;
for (let i = 0; i < N; i++) {
  const p0 = pontos[(i - 1 + N) % N], p1 = pontos[i], p2 = pontos[(i + 1) % N], p3 = pontos[(i + 2) % N];
  const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
  const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
  d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
}
d += " Z";

const CERA = "#6e1410";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <!-- textura e volume da cera derretida -->
    <filter id="sCera" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="14" result="volume"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="ruido"/>
      <feColorMatrix in="ruido" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" result="ruidoA"/>
      <feComposite in="ruidoA" in2="volume" operator="arithmetic" k2="1" k3="1" result="altura"/>
      <feDiffuseLighting in="altura" surfaceScale="9" diffuseConstant="1.15" lighting-color="#ffffff" result="luz">
        <feDistantLight azimuth="225" elevation="50"/>
      </feDiffuseLighting>
      <feSpecularLighting in="altura" surfaceScale="9" specularConstant="0.4" specularExponent="22" lighting-color="#ffd2c4" result="brilho">
        <feDistantLight azimuth="225" elevation="50"/>
      </feSpecularLighting>
      <!-- manchas de cor da cera (mais escura e mais clara em partes) -->
      <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="3" result="manchas"/>
      <feColorMatrix in="manchas" type="matrix" values="0.6 0 0 0 0.62  0.6 0 0 0 0.62  0.6 0 0 0 0.62  0 0 0 0 1" result="fatorCor"/>
      <feComposite in="SourceGraphic" in2="fatorCor" operator="arithmetic" k1="1.05" result="ceraManchada"/>
      <feComposite in="ceraManchada" in2="luz" operator="arithmetic" k1="1.0" result="ceraLuz"/>
      <feComposite in="brilho" in2="SourceAlpha" operator="in" result="brilhoDentro"/>
      <feComposite in="brilhoDentro" in2="ceraLuz" operator="arithmetic" k2="1" k3="1" result="pronto"/>
      <feComposite in="pronto" in2="SourceAlpha" operator="in"/>
    </filter>

    <!-- o emblema vira relevo: claro = alto, escuro = fundo; o alto recebe o dourado -->
    <filter id="sRelevo" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="alt"/>
      <feGaussianBlur in="alt" stdDeviation="1.3" result="altSuave"/>
      <feDiffuseLighting in="altSuave" surfaceScale="7" diffuseConstant="1.1" lighting-color="#ffffff" result="luz">
        <feDistantLight azimuth="225" elevation="45"/>
      </feDiffuseLighting>
      <!-- brilho da cera (fosco) -->
      <feSpecularLighting in="altSuave" surfaceScale="7" specularConstant="0.35" specularExponent="14" lighting-color="#ffd2c4" result="brilho">
        <feDistantLight azimuth="225" elevation="45"/>
      </feSpecularLighting>
      <!-- brilho do ouro (metálico) -->
      <feSpecularLighting in="altSuave" surfaceScale="7" specularConstant="1.25" specularExponent="28" lighting-color="#fff0c2" result="brilhoOuro">
        <feDistantLight azimuth="225" elevation="45"/>
      </feSpecularLighting>
      <!-- cera -->
      <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="3" result="manchas"/>
      <feColorMatrix in="manchas" type="matrix" values="0.6 0 0 0 0.62  0.6 0 0 0 0.62  0.6 0 0 0 0.62  0 0 0 0 1" result="fatorCor"/>
      <feFlood flood-color="${CERA}" result="cera"/>
      <feComposite in="cera" in2="fatorCor" operator="arithmetic" k1="1.05" result="ceraManchada"/>
      <feComposite in="ceraManchada" in2="luz" operator="arithmetic" k1="1.0" result="ceraLuz"/>
      <feComposite in="brilho" in2="ceraLuz" operator="arithmetic" k2="1" k3="1" result="ceraPronta"/>
      <!-- ouro: as próprias cores douradas do emblema (paleta mostarda), iluminadas -->
      <feComponentTransfer in="alt" result="mascaraOuro">
        <feFuncA type="linear" slope="4" intercept="-1.3"/>
      </feComponentTransfer>
      <feComposite in="SourceGraphic" in2="luz" operator="arithmetic" k1="1.25" result="ouroLuz"/>
      <feComposite in="brilhoOuro" in2="ouroLuz" operator="arithmetic" k2="1" k3="1" result="ouroBrilhante"/>
      <feComposite in="ouroBrilhante" in2="mascaraOuro" operator="in" result="ouro"/>
      <feMerge result="pronto">
        <feMergeNode in="ceraPronta"/>
        <feMergeNode in="ouro"/>
      </feMerge>
      <feComposite in="pronto" in2="SourceAlpha" operator="in"/>
    </filter>

    <!-- borda afundada onde o sinete apertou a cera -->
    <radialGradient id="sAfundado" cx=".5" cy=".5" r=".5">
      <stop offset=".9" stop-color="#000" stop-opacity="0"/>
      <stop offset=".97" stop-color="#000" stop-opacity=".35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>

    <filter id="sSombra" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="6" dy="10" stdDeviation="10" flood-color="#000" flood-opacity=".45"/>
    </filter>
  </defs>

  <!-- cera -->
  <g filter="url(#sSombra)">
    <path d="${d}" fill="${CERA}" filter="url(#sCera)"/>
  </g>

  <!-- impressão do brasão (mesmo texto e mesma Arca) -->
  <g filter="url(#sRelevo)">
    ${emblemaInterno}
  </g>
  <circle cx="300" cy="300" r="246" fill="url(#sAfundado)"/>
</svg>
`;

const saida = raiz("apps/web/public/selo-cera.svg");
writeFileSync(saida, svg);
console.log("Gerado:", saida);
