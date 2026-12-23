"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  cultos,
  DIAS,
  endereco,
  hora,
  MAPA_EMBED,
  SANTA_CEIA,
  type Culto,
} from "./dados";
import { linkDoConvite } from "../convite/convites";
import { Paralaxe } from "./efeito-surgir";
import { aCadaMinuto, useProximoCulto } from "./proximo-culto";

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
    // confere na virada de cada minuto, junto com a abertura (pedido do dono em 22/12/2026)
    return aCadaMinuto(() => setHoje(hojeSP().diaSemana));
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
      {/* palavra "Cultos" ao fundo em parallax (pedido do dono em 21/12/2026) */}
      <Paralaxe fator={0.3} className="absolute inset-0 -z-10">
        <p className="absolute top-28 right-[-2%] md:top-16 font-display text-[clamp(7rem,22vw,18rem)] leading-none font-semibold text-[#95352c]/[0.035] italic select-none">
          Cultos
        </p>
      </Paralaxe>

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
      {faixas && <div className="relative z-10 -mx-5 mt-2">{faixas}</div>}

      {/* parte "Venha nos visitar", com o fundo do topo da seção dos cultos (pedido do dono em 21/12/2026) */}
      <div className="relative isolate -mx-5 -mt-24 -mb-12 overflow-hidden px-5 pt-30 pb-12 md:-mb-16 md:pb-16">
        {/* mesmo fundo do topo da seção dos cultos, recomeçando aqui (pedido do dono em 21/12/2026).
            Ele começa 6rem acima, por trás da última faixa, e aparece aos poucos: assim a faixa some nele sem linha na emenda. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent_0,black_9rem)]"
        >
          <div className="absolute inset-0 bg-arca-creme" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,#fff7e3_0%,transparent_55%),radial-gradient(ellipse_at_90%_100%,rgba(217,167,58,0.28)_0%,transparent_55%)]" />
        </div>
        {/* palavra "Visitas" ao fundo em parallax, nos moldes de "Cultos" (pedido do dono em 21/12/2026) */}
        <Paralaxe fator={0.3} className="absolute inset-0 -z-10">
          <p className="absolute top-40 right-[-2%] md:top-44  font-display text-[clamp(7rem,22vw,18rem)] leading-none font-semibold text-[#95352c]/[0.035] italic select-none">
            Visitas
          </p>
        </Paralaxe>
        {/* título da parte do endereço e da linha do tempo (pedido do dono em 21/12/2026), no estilo das outras seções */}
        <div className="mb-8 md:mb-10">
          <p className="mx-auto max-w-xl text-center font-display text-lg text-[#7c2a22]/75 italic">
            Estamos de portas abertas para você e sua família.{" "}
            <span className="md:block">Traga quem você ama!</span>
          </p>
        </div>

        {/* no computador: endereço agrupado à esquerda e a linha do tempo à direita (pedido do dono em 21/12/2026) */}
        <div className="mx-auto max-w-6xl lg:flex lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-12">
          <div className="lg:min-w-0 lg:flex-1 lg:-translate-y-6">
            <LinhaDoTempo proxDia={proxDia} proximo={proximo} hoje={hoje} />
            <ConviteWhatsApp proximo={proximo} />
          </div>

          {/* ---------- endereço ---------- */}
          <div {...entrada(DIAS_COM_CULTO.length + 3)}>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:flex-wrap sm:gap-5 lg:mt-0 lg:w-96 lg:flex-col lg:flex-nowrap lg:items-start lg:text-left">
              {/* mapinha do endereço (pedido do dono em 21/12/2026) */}
              <div className="relative aspect-[96/50] w-full max-w-md sm:basis-full lg:max-w-none">
                <iframe
                  src={MAPA_EMBED}
                  title="Mapa com o endereço da igreja"
                  width="100%"
                  height="100%"
                  className="absolute inset-0 size-full border-0 [filter:sepia(0.3)_saturate(0.85)]"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="flex flex-col items-center gap-1.5 text-[#541a15] lg:flex-row lg:items-start lg:gap-2">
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
                  <span className="font-semibold lg:block">
                    {endereco.linha1}
                  </span>
                  <span className="text-[#7c2a22]/70">
                    <span className="lg:hidden"> · </span>
                    <span className="lg:block">{endereco.linha2}</span>
                    <span className="lg:hidden">, </span>
                    <span className="lg:block">CEP {endereco.cep}</span>
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Prox = ReturnType<typeof useProximoCulto>;

/** Mensagem do convite, com a formatação do WhatsApp (*negrito* e _itálico_) e os dados do próximo culto. */
function textoDoConvite(p: Prox) {
  const rua = `${endereco.linha1}, ${endereco.linha2}`;
  return [
    "🕊 *Você é nosso convidado!*",
    "",
    "Venha adorar a Deus conosco na *Igreja Arca Sagrada*.",
    "",
    ...(p
      ? [
          `📖 *${p.nome}*`,
          ...(p.detalhe ? [`_${p.detalhe}_`] : []),
          `📅 ${p.dia}, ${p.data}`,
          p.agora
            ? `⏰ Está acontecendo agora, até ${hora(p.fim)}`
            : `⏰ Das ${hora(p.inicio)} às ${hora(p.fim)}`,
        ]
      : []),
    `📍 ${rua}`,
    "",
    "_Estamos de portas abertas para você e sua família._",
    "",
    // o WhatsApp lê este endereço e mostra o cartão do culto (e nele a pessoa acha o mapa)
    linkDoConvite(p?.nome),
  ].join("\n");
}

/**
 * Convite pelo WhatsApp, abaixo da linha do tempo (pedido do dono em 23/12/2026):
 * abre o WhatsApp com a mensagem pronta, e a pessoa escolhe para quem mandar.
 */
function ConviteWhatsApp({ proximo }: { proximo: Prox }) {
  return (
    <div className="mt-6 flex justify-center lg:mt-9">
      <a
        href={`https://api.whatsapp.com/send?text=${encodeURIComponent(textoDoConvite(proximo))}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-b from-[#7a2420] to-[#541a15] py-2 pr-6 pl-2 text-left text-arca-creme shadow-[0_10px_24px_-10px_rgba(84,26,21,0.7)] ring-1 ring-[#e3b23c]/60 transition hover:-translate-y-0.5 hover:ring-[#e3b23c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7a2420] motion-reduce:transition-none"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#f3d27a] to-[#c9962e] text-[#541a15]">
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.12 8.12 0 1 1-4.3 15.02l-.31-.19-2.86.83.85-2.78-.2-.32A8.12 8.12 0 0 1 12.04 3.8ZM8.6 7.2c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.75 2.8 4.31 3.81 2.13.84 2.56.67 3.03.63.46-.04 1.49-.61 1.7-1.2.2-.58.2-1.08.14-1.19-.06-.1-.23-.16-.48-.29-.25-.12-1.49-.73-1.72-.82-.23-.08-.4-.12-.57.13-.17.25-.65.82-.8.98-.15.17-.29.19-.54.07-.25-.13-1.06-.4-2.02-1.25-.75-.66-1.25-1.49-1.4-1.74-.14-.25-.01-.38.11-.51.12-.11.26-.3.38-.44.13-.15.17-.25.25-.42.09-.17.05-.31-.02-.44-.06-.12-.56-1.36-.77-1.86-.2-.48-.4-.42-.56-.42Z" />
          </svg>
        </span>
        <span>
          <span className="block font-display text-lg leading-tight italic">
            Convide quem você ama
          </span>
          <span className="mt-0.5 block text-xs text-arca-creme/75">
            {proximo && !proximo.agora
              ? `${proximo.dia}, às ${hora(proximo.inicio)} · pelo WhatsApp`
              : "Envie o convite pelo WhatsApp"}
          </span>
        </span>
      </a>
    </div>
  );
}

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
 * No computador, os 6 cultos ficam lado a lado; no celular, a linha gira como uma roleta na horizontal:
 * o culto do centro fica de frente e os dos lados se inclinam e somem aos poucos (pedido do dono em 21/12/2026).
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
      <p className="text-[7px] leading-tight font-semibold tracking-[0.18em] lg:text-[9px] lg:tracking-[0.3em] text-[#b47f1a] uppercase">
        {DIA_LONGO(c.dia)}
      </p>
      <p className="mt-0.5 font-numero text-sm font-semibold lg:text-xl tracking-tight text-[#7a2420]">
        {hora(c.inicio)}
        <span className="ml-0.5 text-[9px] font-medium text-[#7a2420]/45 lg:text-xs">
          às {hora(c.fim)}
        </span>
      </p>
    </div>
  );
  return (
    <li
      data-destaque={destaque || undefined}
      style={{ transitionDelay: `${indice * 120}ms` }}
      className={`relative row-span-3 grid snap-center grid-rows-subgrid px-3 text-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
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
          className={`relative z-10 grid size-5 place-items-center rounded-full lg:size-6 ${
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

  // roleta no celular: cada culto gira conforme a distância do centro da linha
  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    const computador = window.matchMedia("(min-width: 1024px)");
    const semMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const itens = [...ol.children] as HTMLElement[];
    let quadro = 0;
    const girar = () => {
      quadro = 0;
      if (computador.matches || semMovimento) {
        itens.forEach((li) => {
          li.style.transform = "";
          li.style.filter = "";
          li.style.transitionProperty = "";
        });
        return;
      }
      const caixa = ol.getBoundingClientRect();
      const centro = caixa.left + caixa.width / 2;
      itens.forEach((li) => {
        const r = li.getBoundingClientRect();
        // -1 (esquerda) a 1 (direita), em larguras de meia tela
        const d = Math.max(
          -1.6,
          Math.min(1.6, (r.left + r.width / 2 - centro) / (caixa.width / 2)),
        );
        li.style.transitionProperty = "translate, opacity";
        li.style.transform = `perspective(700px) rotateY(${-d * 34}deg) scale(${1 - Math.abs(d) * 0.12})`;
        li.style.filter = `opacity(${Math.max(0.15, 1 - Math.abs(d) * 0.6)})`;
      });
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(girar);
    };
    girar();
    ol.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(quadro);
      ol.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, [ref]);

  // sempre começa com o próximo culto no centro (pedido do dono em 21/12/2026);
  // o próximo culto só é conhecido depois que a página abre, então centraliza quando ele chega
  const chaveProximo = marcas.proxDia
    ? `${marcas.proxDia.dia}-${marcas.proxDia.inicio}`
    : "";
  useEffect(() => {
    const ol = ref.current;
    if (!ol || !chaveProximo) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const alvo = ol.querySelector<HTMLElement>("[data-destaque]");
    if (!alvo) return;
    ol.scrollTo({
      left: alvo.offsetLeft + alvo.offsetWidth / 2 - ol.clientWidth / 2,
      behavior: "instant",
    });
  }, [ref, chaveProximo]);

  return (
    <div className="mt-5 lg:mt-7">
      <ol
        ref={ref}
        className="-mx-5 grid snap-x snap-mandatory auto-cols-[4.5rem] grid-flow-col grid-rows-[auto_auto_auto] overflow-x-auto px-[calc(50vw-2.25rem)] pb-2 [scrollbar-width:none] lg:mx-auto lg:max-w-lg lg:auto-cols-fr lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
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
      <p className="mt-1 text-center text-[10px] text-[#7c2a22]/50 lg:hidden">
        ← Gire para ver todos os horários →
      </p>
    </div>
  );
}
