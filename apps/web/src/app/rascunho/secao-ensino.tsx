"use client";

import type { ReactNode } from "react";
import { cultos, DIAS, hora } from "./dados";
import { Paralaxe, Surgir } from "./efeito-surgir";
import { Esfera } from "./esfera";

/**
 * Quarta seção: os ministérios de ensino (pedido do dono em 21/12/2026).
 * Fundo creme claro, "Ensino" gigante ao fundo em parallax, cabeçalho editorial
 * e cartões com número, ícone, público, descrição e destaques, girando numa esfera (pedido do dono em 24/12/2026).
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

/** "Quinta, das 19h30 às 21h": sai da lista de cultos, para o cartão mudar junto se o horário mudar. */
function horarioDo(nome: string) {
  const c = cultos.find((c) => c.nome === nome);
  return c ? [`${DIAS[c.dia]}, das ${hora(c.inicio)} às ${hora(c.fim)}`] : [];
}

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
  // cartões 05 e 06: os cultos de ensino da semana (pedido do dono em 24/12/2026)
  {
    numero: "05",
    nome: "Culto de Ensino",
    publico: "Para firmar a fé",
    texto:
      "Uma noite da semana para ouvir, entender e guardar a Palavra, e viver o que ela ensina.",
    destaques: [
      ...horarioDo("Culto de Ensino"),
      "Ensino da Palavra",
      "Fé firmada na Bíblia",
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
        {/* microfone: a Palavra ensinada */}
        <path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 0 0-7 0v5A3.5 3.5 0 0 0 12 15Z" />
        <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7" />
      </svg>
    ),
  },
  {
    numero: "06",
    nome: "Aprendizado na Palavra",
    publico: "Para quem quer aprender mais",
    texto:
      "Um encontro no meio da semana para aprender com a Bíblia aberta, passo a passo.",
    destaques: [
      ...horarioDo("Culto de Aprendizado na Palavra"),
      "Com a Bíblia aberta",
      "Aprender juntos",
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
        {/* lâmpada: "Lâmpada para os meus pés é tua palavra" */}
        <path d="M9 17.5c0-2-3-3.6-3-7.5a6 6 0 0 1 12 0c0 3.9-3 5.5-3 7.5H9Z" />
        <path d="M9.5 21h5" />
      </svg>
    ),
  },
];

/*
 * O vinho é como uma luz parada no meio da tela. A Esfera informa em --longe a distância do cartão até o meio, em
 * lugares (cada lugar mede 107% do cartão). Nada de mask-image aqui: refeita a cada quadro, ela travava o giro.
 */
/** Véu claro, 5 vezes mais largo que o cartão, com uma janela no meio por onde o vinho aparece. Só desliza (leve). */
const VEU =
  "linear-gradient(to right, #fffaf0 34.8%, rgb(255 250 240 / 0) 37.2%, rgb(255 250 240 / 0) 62.8%, #fffaf0 65.2%)";
const VEU_DESLIZA =
  "translateX(calc(clamp(-1.5, var(--longe, 9), 1.5) * -21.4%))";
/** As letras trocam de cor onde o vinho já está forte, a 67% do meio da tela: assim há contraste dos dois lados. */
const LETRAS_CLARAS =
  "inset(0 max(0%, var(--longe, 9) * 107% - 17%) 0 max(0%, var(--longe, 9) * -107% - 17%))";
const LETRAS_ESCURAS =
  "inset(0 max(0%, min(117% + var(--longe, 9) * 107%, 50% - var(--longe, 9) * 9999%)) 0 max(0%, min(117% - var(--longe, 9) * 107%, 50% + var(--longe, 9) * 9999%)))";

/** O que está escrito no cartão, nas cores do cartão claro ou do cartão aceso. */
function Miolo({ m, aceso = false }: { m: Ministerio; aceso?: boolean }) {
  const dourado = aceso ? "text-[#ffe19a]" : "text-[#8f5f10]";
  return (
    <div
      aria-hidden={aceso || undefined}
      style={{ clipPath: aceso ? LETRAS_CLARAS : LETRAS_ESCURAS }}
      className={`flex flex-col p-5 ${aceso ? "absolute inset-0 text-[#fff4dc]" : "relative flex-1 text-[#541a15]"}`}
    >
      {/* número grande, em marca d'água */}
      <span
        aria-hidden
        className={`absolute top-0.5 right-4 font-display text-[3.75rem] leading-none font-semibold italic ${aceso ? "text-[#f3c85a]/25" : "text-[#b47f1a]/[0.13]"}`}
      >
        {Number(m.numero)}
      </span>
      <span
        className={`relative flex size-10 items-center justify-center rounded-xl ${aceso ? "bg-[#f3c85a] text-[#541a15]" : "bg-[#b47f1a]/[0.12] text-[#8f5f10]"}`}
      >
        {m.icone}
      </span>
      <p
        className={`relative mt-2.5 flex min-h-[2lh] items-end text-[10px] leading-[1.35] font-bold tracking-[0.1em] uppercase ${dourado}`}
      >
        {m.publico}
      </p>
      <h3 className="relative mt-1.5 min-h-[2lh] font-display text-[1.25rem] leading-[1.1] font-semibold tracking-tight">
        {m.nome}
      </h3>
      <p className="mt-1.5 mb-3 text-[12.5px] leading-[1.45] opacity-90">
        {m.texto}
      </p>
      <ul className="mt-auto space-y-1 border-t border-current/15 pt-3 text-[12.5px] font-medium">
        {m.destaques.map((d) => (
          <li key={d} className="flex items-center gap-1.5 tracking-[-0.01em]">
            <span
              className={`grid size-[1.15rem] shrink-0 place-items-center rounded-full ${dourado} ${aceso ? "bg-[#f3c85a]/20" : "bg-[#b47f1a]/15"}`}
            >
              <svg
                viewBox="0 0 12 12"
                className="size-2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m2.5 6.3 2.3 2.2 4.7-5" />
              </svg>
            </span>
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Cartão claro com o vinho por cima. O vinho é como uma luz parada no meio da tela: enche o cartão do centro, sai pelo
 * da esquerda e já entra no da direita (pedido do dono em 24/12/2026). Ele também cresce aos poucos até o meio e diminui ao sair (--destaque).
 */
function Cartao({ m }: { m: Ministerio }) {
  return (
    <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[1.45rem] border border-[#e6d3a8] bg-[#fffaf0] shadow-[0_14px_34px_-18px_rgba(84,26,21,0.35)] transition-[border-color,box-shadow] duration-1000 ease-out scale-[calc(1+0.09*var(--destaque,0))] in-data-vez:border-[#e3b23c]/70 in-data-vez:shadow-[0_30px_60px_-22px_rgba(103,37,32,0.6)]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_5%,rgba(247,210,115,0.45)_0%,transparent_48%),linear-gradient(160deg,#a5473b_0%,#8a352c_50%,#672520_100%)]"
      >
        {/* fio dourado no pé: vem junto com o vinho */}
        <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#e3b23c] via-[#f3d27a] to-[#e3b23c]" />
        <span
          style={{ backgroundImage: VEU, transform: VEU_DESLIZA }}
          className="absolute inset-y-0 -left-[200%] w-[500%] will-change-transform"
        />
      </div>
      <Miolo m={m} />
      <Miolo m={m} aceso />
    </article>
  );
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
      </div>

      {/* de ponta a ponta da tela, com os cartões na superfície de uma esfera */}
      <Surgir className="-mx-5 mt-8 md:mt-12">
        <Esfera rotulo="Ministérios de ensino">
          {ministerios.map((m) => (
            <Cartao key={m.nome} m={m} />
          ))}
        </Esfera>
      </Surgir>
    </section>
  );
}
