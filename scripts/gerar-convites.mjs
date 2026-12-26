/**
 * Gera os cartões do convite pelo WhatsApp (1200 x 630), um por culto,
 * em apps/web/public/convite/<culto>.jpg (pedido do dono em 23/12/2026).
 *
 * Uso: node scripts/gerar-convites.mjs (todos) ou node scripts/gerar-convites.mjs quarta-noite (só esse)
 * Precisa do Microsoft Edge (ou do Chrome: informe o caminho em NAVEGADOR) e de internet, por causa das fontes.
 * Se um horário mudar em dados.ts, mude aqui também e gere de novo.
 */
import sharp from "sharp";
import { execFile } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const rodar = promisify(execFile);
const raiz = fileURLToPath(new URL("../", import.meta.url));
const NAVEGADOR =
  process.env.NAVEGADOR ??
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const destino = join(raiz, "apps/web/public/convite");

/** As frases são as mesmas das faixas dos cultos (secao-faixas.tsx). */
const CARTOES = [
  [
    "terca-manha",
    "Com Deus,",
    "com propósito.",
    "Manhã com Deus com Propósito",
    "Terça-feira",
    "8h30 às 10h",
  ],
  [
    "terca-noite",
    "Com Deus,",
    "com propósito.",
    "Noite com Deus com Propósito",
    "Terça-feira",
    "19h30 às 21h",
  ],
  [
    "quarta-tarde",
    "Uma pausa",
    "na sua tarde.",
    "Tarde com Deus com Propósito",
    "Quarta-feira",
    "14h30 às 16h",
  ],
  [
    "quarta-noite",
    "Aprender",
    "na Palavra.",
    "Culto de Aprendizado na Palavra",
    "Quarta-feira",
    "19h30 às 21h",
  ],
  [
    "quinta-noite",
    "Firmados",
    "na Palavra.",
    "Culto de Ensino",
    "Quinta-feira",
    "19h30 às 21h",
  ],
  [
    "domingo-manha",
    "Adorar",
    "em família.",
    "Escola Dominical",
    "Domingo",
    "8h às 10h",
  ],
  [
    "domingo-noite",
    "Adorar",
    "em família.",
    "Culto de Adoração a Deus",
    "Domingo",
    "18h às 20h",
  ],
  [
    "santa-ceia",
    "À mesa",
    "com o Senhor.",
    "Celebração da Santa Ceia",
    "2º domingo do mês",
    "18h às 20h",
  ],
];

const simbolo = `data:image/svg+xml;base64,${readFileSync(join(raiz, "apps/web/public/arca-simbolo.svg")).toString("base64")}`;

const html = ([, linha1, linha2, nome, dia, horario]) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600&family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Space+Grotesk:wght@600&display=block">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; color: #eadcc0;
    font-family: "DM Sans"; background: radial-gradient(circle at 80% 46%, #8a3027 0%, #5e1c17 32%, #38100d 66%, #240907 100%); }
  .grade { position: absolute; inset: 0; background-image: radial-gradient(rgba(243,210,122,.2) 1.4px, transparent 1.6px);
    background-size: 26px 26px; mask-image: linear-gradient(100deg, transparent 45%, #000 100%); }
  .aro { position: absolute; left: 930px; top: 292px; border-radius: 50%; transform: translate(-50%, -50%); }
  .a1 { width: 400px; height: 400px; border: 2px solid rgba(227,178,60,.75); background: radial-gradient(circle, rgba(243,210,122,.25), transparent 68%); }
  .a2 { width: 486px; height: 486px; border: 1px solid rgba(227,178,60,.35); }
  .a3 { width: 590px; height: 590px; border: 1px dashed rgba(227,178,60,.24); }
  .arca { position: absolute; left: 930px; top: 242px; width: 362px; transform: translate(-50%, -50%); filter: drop-shadow(0 14px 26px rgba(0,0,0,.5)); }
  .nome-arca { position: absolute; left: 930px; top: 372px; transform: translateX(-50%); font-family: "Playfair Display"; font-weight: 700; font-size: 40px; line-height: 1; white-space: nowrap; color: #f3c85a; text-shadow: 0 3px 12px rgba(0,0,0,.35); }
  .conteudo { position: absolute; left: 70px; top: 56px; bottom: 54px; width: 640px; display: flex; flex-direction: column; }
  .marca { font-family: "Playfair Display"; font-weight: 700; font-size: 34px; color: #e3b23c; line-height: 1; }
  .marca small { display: block; margin-bottom: 9px; font: 600 14px "DM Sans"; letter-spacing: .3em; color: rgba(234,220,192,.75); }
  h1 { margin-top: auto; font-family: "Playfair Display"; font-weight: 500; font-size: 88px; line-height: 1.02; letter-spacing: -.02em; color: #fff4dc; white-space: nowrap; }
  h1 em { display: block; color: #f3c85a; }
  .nome { margin-top: 24px; font-size: 30px; font-weight: 500; }
  .dados { display: flex; gap: 14px; margin-top: 24px; font-family: "Space Grotesk"; font-weight: 600; font-size: 29px; white-space: nowrap; }
  .dados span { padding: 11px 24px 12px; border-radius: 99px; background: rgba(227,178,60,.17); color: #f3d27a; }
  .pe { margin-top: auto; font-size: 21px; color: rgba(234,220,192,.85); }
  .pe b { color: #f3d27a; font-weight: 600; }
</style></head><body>
  <div class="grade"></div>
  <div class="aro a3"></div><div class="aro a2"></div><div class="aro a1"></div>
  <img class="arca" src="${simbolo}">
  <p class="nome-arca">Arca Sagrada</p>
  <div class="conteudo">
    <p class="marca"><small>IGREJA</small>Ministério Diadema</p>
    <h1>${linha1}<em>${linha2}</em></h1>
    <p class="nome">${nome}</p>
    <p class="dados"><span>${dia}</span><span>${horario}</span></p>
    <p class="pe">Você é nosso convidado &nbsp;·&nbsp; <b>arcasagrada.org</b></p>
  </div>
</body></html>`;

mkdirSync(destino, { recursive: true });
const pasta = mkdtempSync(join(tmpdir(), "convites-"));
try {
  const gerar = async (cartao) => {
    const pagina = join(pasta, `${cartao[0]}.html`);
    const foto = join(pasta, `${cartao[0]}.png`);
    writeFileSync(pagina, html(cartao));
    await rodar(NAVEGADOR, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      `--user-data-dir=${join(pasta, `perfil-${cartao[0]}`)}`,
      "--window-size=1200,900",
      "--virtual-time-budget=5000",
      `--screenshot=${foto}`,
      pathToFileURL(pagina).href,
    ]);
    // leve (o WhatsApp não mostra imagens pesadas)
    const { size } = await sharp(foto)
      .extract({ left: 0, top: 0, width: 1200, height: 630 })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(join(destino, `${cartao[0]}.jpg`));
    console.log(`${cartao[0]}.jpg`, `${Math.round(size / 1024)} KB`);
  };
  // de 3 em 3, para não pesar no computador
  const pedidos = process.argv.slice(2);
  const lista = pedidos.length
    ? CARTOES.filter(([culto]) => pedidos.includes(culto))
    : CARTOES;
  for (let i = 0; i < lista.length; i += 3)
    await Promise.all(lista.slice(i, i + 3).map(gerar));
} finally {
  // a pasta é temporária e criada por este script
  rmSync(pasta, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 300,
  });
}
