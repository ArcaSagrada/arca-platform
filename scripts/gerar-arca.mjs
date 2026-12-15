// Gera assets/brand/arca-simbolo.svg — Arca da Aliança com querubins ajoelhados
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const saida = process.argv[2] ?? fileURLToPath(new URL("../assets/brand/arca-simbolo.svg", import.meta.url));

// treliça de losangos do painel
const lx0 = 150, lx1 = 362, ly0 = 298, ly1 = 366, dw = 23.5, dh = 22;
let losangos = "";
for (let r = -1; r * dh / 2 < ly1 - ly0 + dh; r++) {
  const off = (r % 2 ? dw / 2 : 0);
  for (let x = lx0 - dw + off; x < lx1 + dw; x += dw) {
    const cx = x, cy = ly0 + r * dh / 2;
    losangos += `M${cx.toFixed(1)} ${(cy - dh / 2 + 2).toFixed(1)} L${(cx + dw / 2 - 2).toFixed(1)} ${cy.toFixed(1)} L${cx.toFixed(1)} ${(cy + dh / 2 - 2).toFixed(1)} L${(cx - dw / 2 + 2).toFixed(1)} ${cy.toFixed(1)} Z `;
  }
}
// cravos da faixa superior
let cravos = "";
for (let x = 152; x <= 360; x += 26) cravos += `<circle cx="${x}" cy="275" r="3.2"/>`;

// coluna torneada (lado esquerdo; a direita é espelhada)
const coluna = (x) => `
    <rect x="${x - 4}" y="244" width="36" height="12" rx="3" fill="url(#ouroH)"/>
    <rect x="${x + 2}" y="256" width="24" height="8" rx="2" fill="url(#ouroH)"/>
    <rect x="${x + 5}" y="264" width="18" height="108" fill="url(#ouroH)"/>
    <rect x="${x + 1}" y="310" width="26" height="8" rx="4" fill="url(#ouroH)"/>
    <rect x="${x + 2}" y="372" width="24" height="8" rx="2" fill="url(#ouroH)"/>
    <rect x="${x - 4}" y="380" width="36" height="14" rx="3" fill="url(#ouroH)"/>`;


// ---------- querubim: asa com silhueta suave e pontas de pena ----------
const n1 = (v) => (Math.round(v * 10) / 10).toString();
const pt = ([x, y]) => `${n1(x)} ${n1(y)}`;
/** asa vista de lado (x para a frente, y para baixo), na origem do ombro */
function asa([ox, oy], graus, escala, preenchimento, detalhe, id) {
  const T = [[104, -18], [88, -4], [72, 6], [54, 14], [36, 20], [18, 22]];
  const N = T.slice(1).map(([x, y]) => [x - 14, y - 6]);
  let d = `M-4 6 C2 -8 16 -15 34 -15 C58 -15 84 -19 104 -18`;
  for (let i = 0; i < N.length; i++) {
    const [tx, ty] = T[i], [nx, ny] = N[i], [ux, uy] = T[i + 1];
    d += ` Q${pt([tx - 8, ty + 5])} ${pt([nx, ny])} Q${pt([ux - 3, ny])} ${pt([ux, uy])}`;
  }
  d += " Q6 26 -4 16 Z";
  // escamas (penas de cobertura) e divisões das penas longas
  const escamas = "M6 -4 Q11 4 16 -3 Q21 4 26 -4 Q31 3 36 -5 Q41 2 46 -6";
  const divisoes = N.map(([x, y]) => `M${pt([x, y])} Q${pt([x - 10, y - 3])} ${pt([x - 20, y - 4])}`).join(" ");
  const esc = Array.isArray(escala) ? escala.join(" ") : escala;
  return `<g transform="translate(${ox} ${oy}) rotate(${graus}) scale(${esc})">
        <clipPath id="${id}"><path d="${d}"/></clipPath>
        <path d="${d}" fill="${preenchimento}"/>
        <path d="${escamas} ${divisoes}" clip-path="url(#${id})" fill="none" stroke="${detalhe}" stroke-width="1.3" stroke-linecap="round"/>
        <path d="${d}" fill="none" stroke="#6B4E0E" stroke-width="2"/>
      </g>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="ouro" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FCE7A0"/>
      <stop offset=".5" stop-color="#E3B23C"/>
      <stop offset="1" stop-color="#A06F14"/>
    </linearGradient>
    <linearGradient id="ouroH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#A06F14"/>
      <stop offset=".5" stop-color="#FCE7A0"/>
      <stop offset="1" stop-color="#A06F14"/>
    </linearGradient>
    <linearGradient id="asaOuro" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF0C2"/>
      <stop offset=".6" stop-color="#E8BE4E"/>
      <stop offset="1" stop-color="#B98419"/>
    </linearGradient>
    <linearGradient id="asaFundo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#E3B23C"/>
      <stop offset="1" stop-color="#9A6A12"/>
    </linearGradient>
    <linearGradient id="painel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#C98F22"/>
      <stop offset="1" stop-color="#8E5F10"/>
    </linearGradient>
    <linearGradient id="vara" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#B8483A"/>
      <stop offset=".5" stop-color="#7A2420"/>
      <stop offset="1" stop-color="#4A1210"/>
    </linearGradient>
    <clipPath id="trelica"><rect x="${lx0}" y="${ly0}" width="${lx1 - lx0}" height="${ly1 - ly0}"/></clipPath>
    <!-- asas dos querubins: longas, saindo da ponta do propiciatório em direção ao centro (o lado direito é espelhado) -->
    <g id="querubim" stroke-linejoin="round">
      ${asa([92, 190], -26, [1.5, 1.1], "url(#asaFundo)", "#8E5F10", "recorteAsaTras")}
      ${asa([94, 194], -6, [1.55, 1.12], "url(#asaOuro)", "#B98419", "recorteAsaFrente")}
    </g>
  </defs>

  <!-- querubins -->
  <use href="#querubim"/>
  <use href="#querubim" transform="translate(512 0) scale(-1 1)"/>

  <g stroke="#6B4E0E" stroke-width="2.5" stroke-linejoin="round">
    <!-- propiciatório (tampa) -->
    <rect x="80" y="212" width="352" height="20" rx="3" fill="url(#ouroH)"/>
    <rect x="96" y="232" width="320" height="12" fill="url(#ouro)"/>
    <!-- corpo -->
    <rect x="104" y="244" width="304" height="140" fill="url(#ouro)"/>
    <rect x="140" y="258" width="232" height="114" rx="2" fill="url(#painel)"/>
    <rect x="146" y="266" width="220" height="18" fill="url(#ouroH)"/>
  </g>
  <g fill="#8E5F10">${cravos}</g>
  <!-- treliça -->
  <g clip-path="url(#trelica)">
    <rect x="${lx0}" y="${ly0}" width="${lx1 - lx0}" height="${ly1 - ly0}" fill="#7A5210"/>
    <path d="${losangos}" fill="url(#ouro)" stroke="#8E5F10" stroke-width="1.2"/>
  </g>
  <rect x="${lx0}" y="${ly0}" width="${lx1 - lx0}" height="${ly1 - ly0}" fill="none" stroke="#6B4E0E" stroke-width="2.5"/>
  <!-- vara (em vinho, como as paredes da igreja) -->
  <g stroke="#3A0E0C" stroke-width="2">
    <rect x="22" y="286" width="468" height="11" rx="5.5" fill="url(#vara)"/>
  </g>
  <!-- colunas torneadas nas quinas -->
  <g stroke="#6B4E0E" stroke-width="2.5" stroke-linejoin="round">${coluna(104)}${coluna(380)}
    <!-- base -->
    <rect x="92" y="394" width="328" height="12" rx="3" fill="url(#ouroH)"/>
  </g>
</svg>
`;
writeFileSync(saida, svg);
console.log("ok");
