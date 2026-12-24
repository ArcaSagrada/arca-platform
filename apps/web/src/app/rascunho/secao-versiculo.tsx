"use client";

import { useState, type CSSProperties } from "react";
import {
  EMBACADO_MS,
  EMBACADO_RAPIDO_MS,
  FOTOS,
  useCarrossel,
  type Regua,
} from "./carrossel-abertura";
import { CULTO_DE_ADORACAO, ESCOLA_DOMINICAL, SANTA_CEIA } from "./dados";
import { useProximoCulto } from "./proximo-culto";
import { VEU_DA_ENTRADA } from "./veu-da-entrada";
import {
  VERSICULOS,
  VERSICULOS_DOS_CULTOS,
  type Versiculo,
} from "./versiculos-das-fotos";

/** Culto de cada foto da régua: a foto e o ao vivo daquele culto usam o mesmo versículo. */
const CULTO_DA_FOTO: Record<keyof Regua, string> = {
  ceia: SANTA_CEIA.nome,
  escola: ESCOLA_DOMINICAL,
  adoracao: CULTO_DE_ADORACAO,
};

const TODOS: Record<string, Versiculo> = {
  ...VERSICULOS,
  ...VERSICULOS_DOS_CULTOS,
};

/** Qual versículo combina com o que está na tela: no ao vivo, o do culto; no carrossel, o da foto. */
function useVersiculoDaTela() {
  const { atual, pronta } = useCarrossel();
  const proximo = useProximoCulto();
  // antes de saber o próximo culto nenhuma foto aparece, então nenhum versículo também
  if (!proximo || !pronta) return null;
  if (proximo.agora && VERSICULOS_DOS_CULTOS[proximo.nome]) return proximo.nome;
  const { regua, arquivo } = FOTOS[atual];
  return regua ? CULTO_DA_FOTO[regua] : arquivo;
}

/**
 * Faixa vinho entre a abertura e os cultos, com o versículo da foto que está na tela (pedido do dono em 24/12/2026;
 * antes o versículo ficava sobre a foto). A cor é a mesma do degradê do pé da foto, para as duas se unirem sem corte.
 * O versículo segue o mesmo relógio da foto (--troca): sai enquanto ela embaça e termina de surgir quando a nova fica nítida.
 * Todos os versículos ocupam o mesmo lugar: a altura é a do maior, e a página não pula quando eles trocam.
 */
export function SecaoVersiculo() {
  const naTela = useVersiculoDaTela();
  const rapida = useCarrossel().rapida;
  const aoVivo = useProximoCulto()?.agora ?? false;
  const [anterior, setAnterior] = useState<{
    naTela: string | null;
    saindo: string | null;
  }>({ naTela: null, saindo: null });
  if (anterior.naTela !== naTela)
    setAnterior({ naTela, saindo: anterior.naTela });
  const saindo = anterior.saindo;
  const troca = rapida || aoVivo ? EMBACADO_RAPIDO_MS : EMBACADO_MS;
  return (
    <section
      aria-label="Versículo"
      style={{ "--troca": `${troca}ms` } as CSSProperties}
      className="relative -mt-px shrink-0 bg-[#6e211c] px-6 pb-4 text-center md:pb-5"
    >
      <style>{`
        @keyframes versiculo-surge { from { opacity: 0; filter: blur(10px); transform: translateY(10px); } }
        @keyframes versiculo-sai { to { opacity: 0; filter: blur(8px); } }
        .versiculo-surge { animation: versiculo-surge calc(var(--troca) * 0.58) calc(var(--troca) * 0.42) cubic-bezier(0.16, 1, 0.3, 1) both; }
        .versiculo-sai { animation: versiculo-sai calc(var(--troca) * 0.38) ease-in both; }
      `}</style>
      {/* o véu escuro da entrada continua por cima da faixa e some junto com o da foto */}
      <div
        aria-hidden
        className={`${VEU_DA_ENTRADA} opacity-0 [#inicio:has([data-veu-da-entrada=sim])+*_&]:opacity-100 [#inicio:has([data-veu-da-entrada=sim])+*_&]:duration-0`}
      />
      <div className="relative mx-auto grid max-w-3xl items-start">
        {Object.entries(TODOS).map(([chave, v]) => {
          return (
            <figure
              key={chave}
              aria-hidden={chave !== naTela || undefined}
              data-versiculo={chave === naTela ? "atual" : undefined}
              className={`[grid-area:1/1] ${chave === naTela ? "versiculo-surge" : chave === saindo ? "versiculo-sai" : "invisible"}`}
            >
              <blockquote className="font-display text-[1.05rem] leading-snug text-balance text-arca-creme italic md:text-2xl md:leading-snug">
                {v.texto}
              </blockquote>
              <figcaption className="mt-2 flex items-center justify-center gap-3 font-numero text-xs font-semibold tracking-wide text-arca-mostarda md:text-sm">
                <span
                  aria-hidden
                  className="h-px w-8 bg-gradient-to-r from-transparent to-arca-mostarda"
                />
                {v.referencia}
                <span
                  aria-hidden
                  className="h-px w-8 bg-gradient-to-l from-transparent to-arca-mostarda"
                />
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
