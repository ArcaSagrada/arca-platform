"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  cultos,
  DIAS,
  endereco,
  hora,
  MAPA_URL,
  SANTA_CEIA,
  type Culto,
} from "./dados";
import { useProximoCulto } from "./proximo-culto";

/**
 * Segunda seção: os cultos da semana.
 * Fundo de pergaminho (creme) com "Cultos" gigante ao fundo, cabeçalho,
 * linha do tempo horizontal com os cultos (o próximo em destaque dourado, ou "ao vivo" na hora do culto),
 * a faixa da Santa Ceia com a próxima data e o endereço no fim.
 */

/** Semana da igreja: terça a segunda. */
const ORDEM = [2, 3, 4, 5, 6, 0, 1];
const DIAS_COM_CULTO = ORDEM.filter((d) => cultos.some((c) => c.dia === d));

const minutos = (h: string) => {
  const [hh, mm] = h.split(":").map(Number);
  return hh * 60 + mm;
};

/** Data de hoje no fuso de São Paulo (ano, mês, dia, dia da semana). */
function hojeSP() {
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const v = (t: string) => Number(p.find((x) => x.type === t)?.value);
  const data = new Date(Date.UTC(v("year"), v("month") - 1, v("day")));
  return {
    data,
    diaSemana: data.getUTCDay(),
    minuto: v("hour") * 60 + v("minute"),
  };
}

/** Faz os elementos aparecerem subindo quando entram na tela. */
function useAparecer<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visivel] as const;
}

export function SecaoCultos({ faixas }: { faixas?: ReactNode }) {
  const proximo = useProximoCulto();
  const [hoje, setHoje] = useState<number | null>(null);
  const [ref, visivel] = useAparecer<HTMLDivElement>();

  useEffect(() => {
    const atualizar = () => setHoje(hojeSP().diaSemana);
    atualizar();
    const id = setInterval(atualizar, 60_000);
    return () => clearInterval(id);
  }, []);

  // dia e início do próximo culto (para achar o cartão certo)
  const proxDia = proximo
    ? cultos.find(
        (c) =>
          c.nome === proximo.nome ||
          (proximo.nome === SANTA_CEIA.nome &&
            c.dia === 0 &&
            c.inicio === SANTA_CEIA.inicio),
      )
    : undefined;

  const entrada = (i: number) => ({
    className: `transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
      visivel
        ? "translate-y-0 opacity-100"
        : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
    }`,
    style: { transitionDelay: `${i * 110}ms` },
  });

  return (
    <section
      id="visitar"
      className="relative isolate scroll-mt-20 overflow-hidden bg-arca-creme px-5 py-12 text-[#541a15] md:py-16"
    >
      {/* pergaminho: luzes suaves e a palavra "Cultos" bem grande, quase apagada, ao fundo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_0%,#fff7e3_0%,transparent_55%),radial-gradient(ellipse_at_90%_100%,rgba(217,167,58,0.28)_0%,transparent_55%)]"
      />
      <p
        aria-hidden
        className="pointer-events-none absolute -top-6 right-[-2%] -z-10 font-display text-[clamp(7rem,22vw,18rem)] leading-none font-semibold text-[#95352c]/[0.06] italic select-none"
      >
        Cultos
      </p>

      <div ref={ref} className="mx-auto max-w-6xl">
        {/* ---------- cabeçalho ---------- */}
        <div {...entrada(0)}>
          <div className="text-center">
            <p className="flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.4em] text-[#b47f1a] uppercase">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#b47f1a]" />
              Programação semanal
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#b47f1a]" />
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-tight font-medium text-[#7a2420] italic">
              Nossos cultos
            </h2>
            <p className="mx-auto mt-2 max-w-xl font-display text-lg text-[#7c2a22]/75 italic">
              Você é muito bem-vindo. Venha adorar a Deus conosco.
            </p>
          </div>
        </div>
      </div>

      {/* faixas dos cultos logo abaixo do cabeçalho, de ponta a ponta (pedido do dono em 21/12/2026) */}
      {faixas && <div className="-mx-5 mt-2 mb-12">{faixas}</div>}

      <div className="mx-auto max-w-6xl">
        <LinhaDoTempo proxDia={proxDia} proximo={proximo} hoje={hoje} />

        {/* ---------- endereço ---------- */}
        <div {...entrada(DIAS_COM_CULTO.length + 3)}>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-5">
            <p className="flex items-center gap-2 text-[#541a15]">
              <svg
                viewBox="0 0 24 24"
                className="size-5 shrink-0 text-[#b47f1a]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden
              >
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <span>
                <span className="font-semibold">{endereco.linha1}</span>
                <span className="text-[#7c2a22]/70"> · {endereco.linha2}</span>
              </span>
            </p>
            <a
              href={MAPA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#7a2420] px-5 py-2.5 text-sm font-semibold text-[#f3d27e] shadow-md shadow-[#7a2420]/30 transition hover:bg-[#541a15]"
            >
              Como chegar
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

type Prox = ReturnType<typeof useProximoCulto>;
type Marcas = { proxDia?: Culto; proximo: Prox; hoje: number | null };

const DIA_LONGO = (d: number) =>
  d === 0 || d === 6 ? DIAS[d] : `${DIAS[d]}-feira`;

const doDia = (d: number) =>
  cultos
    .filter((c) => c.dia === d)
    .sort((a, b) => minutos(a.inicio) - minutos(b.inicio));

const ehProximo = (c: Culto, proxDia?: Culto) =>
  !!proxDia && proxDia.dia === c.dia && proxDia.inicio === c.inicio;

/**
 * Linha do tempo na horizontal (escolhida pelo dono em 21/12/2026):
 * uma linha dourada atravessa a seção, com um ponto por culto, de terça a domingo.
 * Os cultos alternam: um em cima da linha, o seguinte embaixo (pedido do dono em 21/12/2026).
 * No computador, os 6 cultos ficam lado a lado; no celular, a linha desliza para o lado com o dedo.
 */
function ItemLinha({
  c,
  indice,
  primeiro,
  ultimo,
  visivel,
  marcas,
}: {
  c: Culto;
  indice: number;
  primeiro: boolean;
  ultimo: boolean;
  visivel: boolean;
  marcas: Marcas;
}) {
  const destaque = ehProximo(c, marcas.proxDia);
  // pares em cima da linha, ímpares embaixo
  const emCima = indice % 2 === 0;
  // só o dia da semana e o horário (pedido do dono em 21/12/2026)
  const conteudo = (
    <div className={`-mx-[30%] ${emCima ? "pb-0.5" : "pt-0.5"}`}>
      <p className="text-[9px] leading-tight font-semibold tracking-[0.3em] text-[#b47f1a] uppercase">
        {DIA_LONGO(c.dia)}
      </p>
      <p className="mt-0.5 font-numero text-xl font-semibold tracking-tight text-[#7a2420]">
        {hora(c.inicio)}
        <span className="ml-1 text-xs font-medium text-[#7a2420]/45">
          às {hora(c.fim)}
        </span>
      </p>
    </div>
  );
  return (
    <li
      style={{ transitionDelay: `${indice * 120}ms` }}
      className={`relative row-span-3 grid snap-start grid-rows-subgrid px-3 text-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        visivel
          ? "translate-y-0 opacity-100"
          : `${emCima ? "-translate-y-6" : "translate-y-6"} opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100`
      }`}
    >
      {/* metade de cima */}
      <div className="flex flex-col justify-end">{emCima && conteudo}</div>

      {/* trecho da linha dourada + ponto (com um risquinho até o texto) */}
      <div className="relative -mx-3 my-0.5 flex h-5 items-center justify-center">
        <span
          aria-hidden
          className={`absolute top-1/2 h-px -translate-y-1/2 bg-[#b47f1a]/60 ${primeiro ? "left-1/2" : "left-0"} ${ultimo ? "right-1/2" : "right-0"}`}
        />
        <span
          aria-hidden
          className={`absolute left-1/2 h-2 w-px -translate-x-1/2 bg-[#b47f1a]/50 ${emCima ? "-top-2" : "-bottom-2"}`}
        />
        <span
          className={`relative z-10 grid size-6 place-items-center rounded-full ${
            destaque
              ? "bg-[#e3b23c] ring-[3px] ring-[#e3b23c]/30"
              : "bg-[#7a2420] ring-[3px] ring-arca-creme"
          }`}
        >
          {destaque && (
            <span className="absolute inset-0 animate-ping rounded-full bg-[#e3b23c]/60" />
          )}
          <span className="size-1.5 rounded-full bg-arca-creme" />
        </span>
      </div>

      {/* metade de baixo */}
      <div>{!emCima && conteudo}</div>
    </li>
  );
}

function LinhaDoTempo(marcas: Marcas) {
  const todos = DIAS_COM_CULTO.flatMap((d) => doDia(d));
  const [ref, visivel] = useAparecer<HTMLOListElement>();
  return (
    <div className="mt-7">
      <ol
        ref={ref}
        className="-mx-5 grid snap-x snap-mandatory auto-cols-[7.5rem] grid-flow-col grid-rows-[auto_auto_auto] scroll-px-14 overflow-x-auto px-14 pb-2 [scrollbar-width:none] lg:mx-auto lg:max-w-lg lg:auto-cols-fr lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {todos.map((c, i) => (
          <ItemLinha
            key={`${c.dia}-${c.inicio}`}
            c={c}
            indice={i}
            primeiro={i === 0}
            ultimo={i === todos.length - 1}
            visivel={visivel}
            marcas={marcas}
          />
        ))}
      </ol>
      <p className="mt-2 text-center text-[11px] text-[#7c2a22]/50 lg:hidden">
        Deslize para o lado para ver todos →
      </p>
    </div>
  );
}
