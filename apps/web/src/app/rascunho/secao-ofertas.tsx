"use client";

import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { pix } from "./dados";
import { Paralaxe, Surgir } from "./efeito-surgir";
import { CHAVE_EXEMPLO, codigoPix } from "./pix";

/**
 * Sexta seção: dízimos e ofertas pelo PIX (pedido do dono em 21/12/2026; antes era um botão flutuante, que ele não aprovou).
 * Fundo vinho médio como Ministérios, texto e passos à esquerda e um cartão claro à direita com o QR Code,
 * o botão "Copiar código PIX" (o principal no celular, onde não dá para ler o QR da própria tela) e a chave.
 */

const passos = [
  "Abra o aplicativo do seu banco e escolha PIX.",
  "No computador, leia o QR Code. No celular, use PIX Copia e Cola.",
  "Escolha o valor que Deus colocou no seu coração e confirme.",
];

function IconeCoracao({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />
    </svg>
  );
}

export function SecaoOfertas() {
  const [copiado, setCopiado] = useState<"" | "codigo" | "chave">("");
  const exemplo = pix.chave.trim() === "";
  const chave = exemplo ? CHAVE_EXEMPLO : pix.chave.trim();
  const codigo = codigoPix(chave);

  async function copiar(texto: string, qual: "codigo" | "chave") {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(qual);
      window.setTimeout(() => setCopiado(""), 2500);
    } catch {
      setCopiado("");
    }
  }

  return (
    <section
      id="ofertas"
      className="relative isolate scroll-mt-20 overflow-clip bg-[#e1c793] px-5 py-20 text-[#541a15] md:py-28"
    >
      {/* fundo claro dourado (pedido do dono em 21/12/2026: "deixar mais claro o fundo"), diferente do creme do Ensino */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_85%_0%,rgba(255,246,225,0.45)_0%,transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(190,135,40,0.32)_0%,transparent_60%),radial-gradient(ellipse_at_20%_30%,rgba(227,178,60,0.12)_0%,transparent_45%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#b47f1a]/35 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#b47f1a]/40 to-transparent"
      />
      <Paralaxe fator={0.3} className="absolute inset-0 -z-10">
        <p className="absolute top-40 left-[-3%] font-display text-[clamp(6rem,18vw,15rem)] leading-none font-semibold text-[#95352c]/[0.05] italic select-none md:top-56">
          Ofertas
        </p>
      </Paralaxe>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Surgir>
          <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.35em] text-[#b47f1a] uppercase">
            <span className="h-px w-8 bg-[#b47f1a]/60" />
            Dízimos e ofertas
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight md:text-6xl">
            Contribua com
            <span className="block text-[#b47f1a] italic">a obra de Deus.</span>
          </h2>
          <p className="mt-5 max-w-md font-display text-lg leading-relaxed text-[#7c2a22]/90 italic">
            Se Deus tocar o seu coração, faça a sua oferta pelo PIX. Cada
            semente ajuda a igreja a levar todo o nosso trabalho mais longe e
            para mais pessoas.
          </p>
          <ol className="mt-8 space-y-4">
            {passos.map((p, i) => (
              <li key={p} className="flex items-start gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#b47f1a]/45 bg-white/50 font-numero text-xs font-semibold text-[#b47f1a]">
                  {i + 1}
                </span>
                <span className="pt-1.5 text-sm leading-relaxed text-[#541a15]/80">
                  {p}
                </span>
              </li>
            ))}
          </ol>
        </Surgir>

        {/* cartão claro com o QR Code e os botões de copiar */}
        <Surgir atraso={150}>
          <div className="mx-auto w-full max-w-sm rounded-3xl border border-[#b47f1a]/25 bg-gradient-to-b from-white to-[#fdf8ee] p-6 text-[#541a15] shadow-[0_30px_60px_-25px_rgba(120,70,20,0.35)] md:p-8">
            <p className="flex items-center justify-center gap-2 text-[10px] font-semibold tracking-[0.3em] text-[#b47f1a] uppercase">
              <IconeCoracao className="size-3.5" />
              PIX da igreja
            </p>

            {exemplo && (
              <p className="mt-4 rounded-xl border border-dashed border-[#b47f1a]/50 bg-[#e3b23c]/10 px-3 py-2 text-center text-xs font-semibold text-[#8a5f10]">
                EXEMPLO: a chave PIX da igreja ainda não foi colocada.
              </p>
            )}

            <div className="mx-auto mt-5 w-fit rounded-2xl border border-[#b47f1a]/25 bg-white p-3 shadow-sm">
              <QRCodeSVG
                value={codigo}
                size={176}
                fgColor="#2b0c0a"
                bgColor="#ffffff"
                level="M"
                title="QR Code do PIX da igreja"
                className={exemplo ? "opacity-40" : ""}
              />
            </div>

            <button
              type="button"
              onClick={() => copiar(codigo, "codigo")}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#6e211c] py-3.5 text-sm font-semibold text-arca-creme shadow-[0_8px_20px_rgba(110,33,28,0.3)] transition hover:bg-[#541a15]"
            >
              {copiado === "codigo" ? "Código copiado!" : "Copiar código PIX"}
            </button>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#b47f1a]/20 bg-white/60 px-4 py-2.5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#b47f1a] uppercase">
                  Chave PIX
                </p>
                <p className="truncate font-numero text-sm">{chave}</p>
              </div>
              <button
                type="button"
                onClick={() => copiar(chave, "chave")}
                className="shrink-0 text-xs font-semibold text-[#6e211c] underline-offset-2 hover:underline"
              >
                {copiado === "chave" ? "Copiada!" : "Copiar"}
              </button>
            </div>
            <p className="mt-3 text-center text-[11px] text-[#541a15]/55">
              {pix.nome} · Diadema - SP
            </p>
          </div>
        </Surgir>
      </div>
    </section>
  );
}
