"use client";

import { Paralaxe, Surgir } from "./efeito-surgir";

/**
 * Quinta seção: os ministérios da igreja (pedido do dono em 21/12/2026).
 * Fundo vinho médio, "Ministérios" gigante ao fundo em parallax, cabeçalho à esquerda (fixo ao rolar no computador)
 * e uma lista elegante em linhas: número, nome grande, frase e ícone.
 * ATENÇÃO: a lista e os textos são SUGESTÕES; a igreja ainda precisa confirmar.
 */

type Ministerio = { nome: string; texto: string; icone: string };

const ministerios: Ministerio[] = [
  {
    nome: "Louvor",
    texto: "Conduz a igreja em adoração, com música e coração voltados a Deus.",
    icone:
      "M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  },
  {
    nome: "Mulheres",
    texto: "Comunhão, cuidado e crescimento espiritual entre as irmãs.",
    icone:
      "M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z",
  },
  {
    nome: "Homens",
    texto: "Homens firmes na fé, servindo em casa, na igreja e no trabalho.",
    icone: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z",
  },
  {
    nome: "Jovens e adolescentes",
    texto: "Uma geração apaixonada por Jesus, com amizade e discipulado.",
    icone: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z",
  },
  {
    nome: "Missões",
    texto: "Levar o Evangelho a quem ainda não conhece, perto e longe.",
    icone:
      "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z",
  },
  {
    nome: "Recepção",
    texto: "O primeiro sorriso de quem chega: acolher cada visitante.",
    icone:
      "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  },
  {
    nome: "Mídia",
    texto: "Som, imagem e transmissão para a Palavra chegar mais longe.",
    icone:
      "M23 7l-7 5 7 5V7ZM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z",
  },
];

export function SecaoMinisterios() {
  return (
    <section
      id="ministerios"
      className="relative isolate scroll-mt-20 overflow-clip bg-[#6e211c] px-5 py-20 text-arca-creme md:py-28"
    >
      {/* fundo vinho médio (pedido do dono em 21/12/2026): mais claro no alto à esquerda, mais fundo embaixo à direita */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_15%_0%,rgba(160,60,48,0.55)_0%,transparent_55%),radial-gradient(ellipse_at_90%_100%,rgba(58,17,14,0.55)_0%,transparent_60%),radial-gradient(ellipse_at_80%_20%,rgba(227,178,60,0.08)_0%,transparent_45%)]"
      />
      {/* fio dourado no alto, separando da seção de cima */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arca-mostarda/40 to-transparent"
      />
      {/* fio dourado embaixo, separando do rodapé escuro */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-arca-mostarda/50 to-transparent"
      />
      {/* palavra "Ministérios" ao fundo em parallax, como nas outras seções */}
      <Paralaxe fator={0.3} className="absolute inset-0 -z-10">
        <p className="absolute top-56 right-[-3%] font-display text-[clamp(6rem,18vw,15rem)] leading-none font-semibold text-arca-mostarda/[0.05] italic select-none md:top-72">
          Ministérios
        </p>
      </Paralaxe>

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* cabeçalho à esquerda; no computador fica parado enquanto a lista passa */}
        <div>
          <Surgir className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.35em] text-arca-mostarda uppercase">
              <span className="h-px w-8 bg-arca-mostarda/60" />
              Ministérios
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight md:text-6xl">
              Muitos dons,
              <span className="block text-arca-mostarda italic">
                um só Espírito.
              </span>
            </h2>
            <p className="mt-5 max-w-sm font-display text-lg leading-relaxed text-arca-creme/75 italic">
              Cada pessoa tem um lugar para servir. Conheça os ministérios e
              descubra onde Deus quer usar você.
            </p>
          </Surgir>
        </div>

        {/* lista elegante: uma linha por ministério */}
        <ol className="border-t border-arca-creme/15">
          {ministerios.map((m, i) => (
            <li key={m.nome} className="border-b border-arca-creme/15">
              <Surgir atraso={(i % 4) * 80}>
                <article className="group relative isolate grid grid-cols-[2rem_1fr_auto] items-center gap-x-4 gap-y-1 overflow-hidden py-5 md:grid-cols-[2.5rem_1fr_15rem_auto] md:gap-x-6 md:py-6">
                  {/* faixa dourada que entra da esquerda ao passar o mouse */}
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-arca-mostarda/20 via-arca-mostarda/[0.07] to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                  <span className="pl-1 font-numero text-xs font-medium tracking-widest text-arca-mostarda">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl leading-tight font-semibold text-arca-creme transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                    {m.nome}
                  </h3>
                  <p className="col-start-2 row-start-2 text-sm leading-relaxed text-arca-creme/70 md:col-start-3 md:row-start-1">
                    {m.texto}
                  </p>
                  <span className="col-start-3 row-start-1 flex size-10 items-center justify-center rounded-full border border-arca-mostarda/35 text-arca-mostarda transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-arca-mostarda group-hover:text-[#541a15] md:col-start-4">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-[18px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d={m.icone} />
                    </svg>
                  </span>
                </article>
              </Surgir>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
