"use client";

import type { MouseEvent, ReactNode } from "react";
import { Paralaxe, Surgir } from "./efeito-surgir";

/**
 * Quarta seção: os ministérios de ensino (pedido do dono em 21/12/2026).
 * Fundo creme claro, "Ensino" gigante ao fundo em parallax, cabeçalho editorial
 * e quatro cartões com número, ícone, público, descrição e destaques.
 * Os textos são sugestões e ainda precisam da confirmação da igreja.
 */

type Ministerio = {
  numero: string;
  nome: string;
  publico: string;
  texto: string;
  destaques: string[];
  icone: ReactNode;
};

const ICONE = "size-6";

const ministerios: Ministerio[] = [
  {
    numero: "01",
    nome: "Kids",
    publico: "Para as crianças",
    texto:
      "As crianças aprendem as histórias da Bíblia de um jeito alegre, perto de Jesus desde cedo.",
    destaques: [
      "Histórias bíblicas",
      "Louvor e atividades",
      "Valores para a vida",
    ],
    icone: (
      <svg
        viewBox="0 0 24 24"
        className={ICONE}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
        <path d="M8.5 14.5s1.3 1.8 3.5 1.8 3.5-1.8 3.5-1.8M9 9.5h.01M15 9.5h.01" />
      </svg>
    ),
  },
  {
    numero: "02",
    nome: "Escola Bíblica",
    publico: "Para toda a família",
    texto:
      "Estudo da Palavra em classes, com conversa, perguntas e aplicação para o dia a dia.",
    destaques: [
      "Domingo, das 8h às 10h",
      "Estudo livro a livro",
      "Comunhão e perguntas",
    ],
    icone: (
      <svg
        viewBox="0 0 24 24"
        className={ICONE}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M12 6.5C10.5 5 8 4.5 4 4.5v14c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-14c-4 0-6.5.5-8 2Z" />
        <path d="M12 6.5v14" />
      </svg>
    ),
  },
  {
    numero: "03",
    nome: "Teologia",
    publico: "Para quem quer se aprofundar",
    texto:
      "Formação mais profunda nas Escrituras e na doutrina, para servir melhor a Deus e à igreja.",
    destaques: [
      "Doutrina bíblica",
      "História da igreja",
      "Preparo para servir",
    ],
    icone: (
      <svg
        viewBox="0 0 24 24"
        className={ICONE}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M2 9l10-5 10 5-10 5-10-5Z" />
        <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
      </svg>
    ),
  },
  {
    numero: "04",
    // cartão 04: estudo dos cinco ministérios de Efésios 4 (pedido do dono em 21/12/2026)
    nome: "Os cinco ministérios",
    publico: "Para quem quer servir na obra",
    texto:
      "Apóstolos, profetas, evangelistas, pastores e doutores: o que o Espírito Santo reservou para a obra de Deus (Efésios 4).",
    destaques: ["Um por um", "Com a Bíblia aberta", "Para servir melhor"],
    icone: (
      <svg
        viewBox="0 0 24 24"
        className={ICONE}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {/* chama: o Espírito Santo */}
        <path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7Z" />
      </svg>
    ),
  },
];

/** Luz dourada que acompanha o mouse dentro do cartão (sem estado: só variáveis CSS). */
function moverLuz(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export function SecaoEnsino() {
  return (
    <section
      id="ensino"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#fbf6ec] px-5 py-20 text-[#541a15] md:py-28"
    >
      {/* fundo: brilhos vinho e dourado */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_85%_0%,rgba(217,167,58,0.14)_0%,transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(217,167,58,0.10)_0%,transparent_50%)]"
      />
      {/* fio dourado no alto, separando da seção de cima */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#b47f1a]/30 to-transparent"
      />
      {/* palavra "Ensino" ao fundo em parallax, à direita como "Visitas" */}
      <Paralaxe fator={0.3} className="absolute inset-0 -z-10">
        <p className="absolute top-64 right-[-2%] md:top-80 font-display text-[clamp(7rem,22vw,18rem)] leading-none font-semibold text-[#95352c]/[0.035] italic select-none">
          Ensino
        </p>
      </Paralaxe>

      <div className="mx-auto max-w-6xl">
        {/* cabeçalho editorial: no computador, texto à esquerda e título à direita (pedido do dono em 23/12/2026); no celular, título primeiro */}
        <Surgir className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-16">
          <div className="lg:order-2 lg:text-right">
            <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.35em] text-[#b47f1a] uppercase lg:flex-row-reverse">
              <span className="h-px w-8 bg-[#b47f1a]/60" />
              Instituto de Ensino Arca Sagrada
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight md:text-6xl">
              Crescer na Palavra,
              <span className="block text-[#b47f1a] italic">
                em cada fase da vida.
              </span>
            </h2>
          </div>
          <p className="max-w-md font-display text-lg leading-relaxed text-[#7c2a22]/75 italic lg:pb-2">
            Da primeira história contada às crianças ao estudo mais profundo das
            Escrituras: há um lugar para você aprender e crescer.
          </p>
        </Surgir>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-5">
          {ministerios.map((m, i) => (
            <li key={m.nome}>
              <Surgir atraso={i * 120} className="h-full">
                <article
                  onMouseMove={moverLuz}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#e9dcc0] bg-white/80 p-7 shadow-[0_2px_10px_-4px_rgba(84,26,21,0.08)] transition duration-500 hover:-translate-y-1.5 hover:border-[#d9a73a]/50 hover:shadow-[0_24px_50px_-20px_rgba(180,127,26,0.3)]"
                >
                  {/* luz que segue o mouse */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition duration-500 group-hover:opacity-100 [background:radial-gradient(280px_circle_at_var(--x,50%)_var(--y,0%),rgba(217,167,58,0.10),transparent_70%)]"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl border border-[#b47f1a]/25 bg-[#b47f1a]/[0.08] text-[#b47f1a] transition duration-500 group-hover:bg-[#b47f1a] group-hover:text-white">
                      {m.icone}
                    </span>
                    <span className="font-numero text-sm font-medium tracking-widest text-[#541a15]/25">
                      {m.numero}
                    </span>
                  </div>
                  <p className="mt-8 text-[10px] lg:min-h-[2lh] font-semibold tracking-[0.3em] text-[#b47f1a] uppercase">
                    {m.publico}
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-tight lg:min-h-[2lh] font-semibold text-[#7a2420]">
                    {m.nome}
                  </h3>
                  <p className="mt-3 mb-6 text-sm leading-relaxed text-[#7c2a22]/70">
                    {m.texto}
                  </p>
                  <ul className="mt-auto space-y-2 border-t border-[#541a15]/10 pt-5 text-sm text-[#541a15]/80">
                    {m.destaques.map((d) => (
                      <li key={d} className="flex items-center gap-2.5">
                        <span className="size-1.5 rotate-45 bg-[#b47f1a]/70" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  {/* fio dourado que cresce ao passar o mouse */}
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-7 h-0.5 w-10 bg-gradient-to-r from-[#b47f1a] to-transparent transition-all duration-700 group-hover:w-[calc(100%-3.5rem)]"
                  />
                </article>
              </Surgir>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
