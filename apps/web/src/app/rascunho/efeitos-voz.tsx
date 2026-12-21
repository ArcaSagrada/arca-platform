"use client";

import { useEffect, useRef } from "react";

/**
 * Efeito de voz do controle da rádio: um globo de linhas douradas (latitude e longitude) girando em 3D,
 * com ondas que correm pela superfície conforme o som de verdade da música (análise do áudio).
 * Com a rádio parada, o globo fica parado.
 */

const OURO = "243, 210, 122";
const FAIXAS = 24;
const LADO = 40;

type Ponto3D = { x: number; y: number; z: number };

/** Gira um ponto em volta do eixo Y e depois do eixo X. */
function girar(p: Ponto3D, ay: number, ax: number): Ponto3D {
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  const x = p.x * cy - p.z * sy;
  let z = p.x * sy + p.z * cy;
  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  const y = p.y * cx - z * sx;
  z = p.y * sx + z * cx;
  return { x, y, z };
}

/** Projeta um ponto 3D na tela, com perspectiva. */
function projetar(p: Ponto3D, raio: number) {
  const perspectiva = 2.6 / (2.6 + p.z);
  return {
    x: LADO / 2 + p.x * raio * perspectiva,
    y: LADO / 2 + p.y * raio * perspectiva,
    z: p.z,
  };
}

/** Linhas do globo: 5 de latitude e 6 de longitude, cada uma com 33 pontos. */
const LINHAS: Ponto3D[][] = [
  ...[-2, -1, 0, 1, 2].map((lat) => {
    const fi = (lat / 3) * (Math.PI / 2);
    return Array.from({ length: 33 }, (_, k) => {
      const t = (k / 32) * Math.PI * 2;
      return {
        x: Math.cos(fi) * Math.cos(t),
        y: Math.sin(fi),
        z: Math.cos(fi) * Math.sin(t),
      };
    });
  }),
  ...[0, 1, 2, 3, 4, 5].map((lon) => {
    const t = (lon / 6) * Math.PI;
    return Array.from({ length: 33 }, (_, k) => {
      const fi = (k / 32) * Math.PI * 2;
      return {
        x: Math.cos(fi) * Math.cos(t),
        y: Math.sin(fi),
        z: Math.cos(fi) * Math.sin(t),
      };
    });
  }),
];

export function OndasDeVoz({
  tocando,
  ativo,
  analisador,
}: {
  /** A rádio está tocando: o globo gira. */
  tocando: boolean;
  /** Há som saindo (tocando, sem mudo e com volume): as ondas reagem à música. */
  ativo: boolean;
  analisador: AnalyserNode | null;
}) {
  const tela = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = tela.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const escala = window.devicePixelRatio || 1;
    canvas.width = LADO * escala;
    canvas.height = LADO * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.shadowColor = `rgba(${OURO}, 0.85)`;
    ctx.lineWidth = 0.8;

    const dados = analisador
      ? new Uint8Array(analisador.frequencyBinCount)
      : null;
    const energia = new Array<number>(FAIXAS).fill(0);
    const reduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const raio = LADO * 0.27;
    let anguloY = 0.6;
    let anguloX = 0.45;
    let quadro = 0;
    let anterior = performance.now();

    const desenhar = (tempo: number) => {
      const dt = Math.min(50, tempo - anterior);
      anterior = tempo;
      if (dados && analisador && ativo) analisador.getByteFrequencyData(dados);
      let media = 0;
      for (let f = 0; f < FAIXAS; f++) {
        let alvo = 0;
        if (ativo && dados)
          alvo =
            (dados[Math.floor((f / FAIXAS) * dados.length * 0.75)] / 255) **
            1.5;
        else if (ativo) alvo = 0.35 + 0.3 * Math.sin(tempo / 220 + f);
        energia[f] += (alvo - energia[f]) * 0.3;
        media += energia[f] / FAIXAS;
      }
      // gira só com a rádio tocando
      if (tocando && !reduzido) {
        anguloY += dt * (0.0012 + media * 0.004);
        anguloX = 0.45 + Math.sin(tempo / 2600) * 0.25;
      }

      ctx.clearRect(0, 0, LADO, LADO);
      const ponto = (p: Ponto3D) => {
        const e =
          energia[
            Math.floor(
              ((Math.atan2(p.z, p.x) + Math.PI) / (Math.PI * 2)) * (FAIXAS - 1),
            )
          ];
        const r = 1 + e * 0.35 * (0.5 + 0.5 * Math.sin(p.y * 6 - tempo / 150));
        return projetar(
          girar({ x: p.x * r, y: p.y * r, z: p.z * r }, anguloY, anguloX),
          raio,
        );
      };
      for (const linha of LINHAS) {
        for (let k = 0; k < linha.length - 1; k++) {
          const a = ponto(linha[k]);
          const b = ponto(linha[k + 1]);
          const frente = (2 - a.z - b.z) / 4; // 0 atrás, 1 na frente
          ctx.shadowBlur = ativo ? 3 * frente : 0;
          ctx.strokeStyle = `rgba(${OURO}, ${0.12 + frente * 0.8})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      // parado e sem som, basta desenhar uma vez
      if (tocando || energia.some((e) => e > 0.005))
        quadro = requestAnimationFrame(desenhar);
    };
    quadro = requestAnimationFrame(desenhar);
    return () => cancelAnimationFrame(quadro);
  }, [tocando, ativo, analisador]);

  return <canvas ref={tela} aria-hidden className="-my-1 size-10" />;
}
