"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useFraseMontada } from "./frase-montada";
import { VEU_DA_ENTRADA } from "./veu-da-entrada";
import { VERSICULOS } from "./versiculos-das-fotos";

/**
 * Fotos do carrossel da abertura, na ordem em que aparecem (enviadas pelo dono em 24/12/2026).
 * `posicao`: o ponto da foto que fica à mostra. O primeiro número vale no celular (corte dos lados);
 * o segundo, no computador (corte em cima e embaixo).
 */
type Foto = {
  arquivo: string;
  posicao: string;
  /** Régua de comunicação: a foto só entra quando o gatilho dela está valendo. */
  regua?: keyof Regua;
};
/** Gatilhos da régua de comunicação que usam o carrossel. */
export type Regua = {
  /** Semana da Santa Ceia. */
  ceia: boolean;
  /** O próximo culto é a Escola Dominical. */
  escola: boolean;
  /** O próximo culto é o Culto de Adoração a Deus (no domingo da Santa Ceia, vale a Santa Ceia). */
  adoracao: boolean;
};
const FOTOS: Foto[] = [
  { arquivo: "igreja-cheia", posicao: "68% 0%" },
  // só entra na semana da Santa Ceia, com a frase, os efeitos e as cores dela (pedido do dono em 24/12/2026)
  { arquivo: "santa-ceia", posicao: "", regua: "ceia" },
  { arquivo: "coral", posicao: "64% 34%" },
  { arquivo: "pulpito", posicao: "79% 4%" },
  { arquivo: "festa-baloes", posicao: "59% 20%" },
  { arquivo: "atentos-a-palavra", posicao: "20% 41%" },
  { arquivo: "arca-no-pulpito", posicao: "53% 0%" },
  { arquivo: "oracao", posicao: "82% 51%" },
  { arquivo: "casa-de-deus", posicao: "40% 4%" },
  { arquivo: "culto-de-frente", posicao: "47% 22%" },
  { arquivo: "conjunto-lilas", posicao: "75% 70%" },
  { arquivo: "louvor-do-alto", posicao: "79% 34%" },
  { arquivo: "familia-reunida", posicao: "61% 55%" },
  { arquivo: "igreja-reunida", posicao: "75% 46%" },
  // quando o próximo culto é um destes, a abertura começa pela foto dele, com a data e o nome grandes por cima
  // (pedidos do dono em 24/12/2026)
  { arquivo: "escola-dominical", posicao: "84% 72%", regua: "escola" },
  { arquivo: "culto-de-adoracao", posicao: "47% 50%", regua: "adoracao" },
];

/** Tempo de cada foto na tela, já contando a transição (o dono pediu mais tempo em 24/12/2026: era 7 s). */
const TROCA_MS = 12_000;
/** A Santa Ceia fica mais tempo: a frase precisa se montar, brilhar e ficar parada para ser lida. */
const TROCA_CEIA_MS = 18_000;
const tempoDaFoto = (i: number) =>
  FOTOS[i].regua === "ceia" ? TROCA_CEIA_MS : TROCA_MS;

/** Duração do embaçado: suave na troca automática, mais rápida quando a pessoa usa as setas. */
const EMBACADO_MS = 2600;
const EMBACADO_RAPIDO_MS = 1300;

/* Estado do carrossel, dividido entre as fotos (no fundo) e o controle (por cima). */
type Estado = {
  atual: number;
  anterior: number;
  /** Foto pedida pelas setas, esperando carregar ou a troca em andamento terminar. */
  pedida: number | null;
  rapida: boolean;
  tocando: boolean;
  regua: Regua;
};
const INICIAL: Estado = {
  atual: 0,
  anterior: -1,
  pedida: null,
  rapida: false,
  tocando: true,
  regua: { ceia: false, escola: false, adoracao: false },
};
let estado = INICIAL;
let fimDaTroca = 0;
let espera: ReturnType<typeof setTimeout> | undefined;
const avisos = new Set<() => void>();
const carregadas = new Set<number>();

function mudar(novo: Partial<Estado>) {
  estado = { ...estado, ...novo };
  avisos.forEach((a) => a());
}

function ouvir(aviso: () => void) {
  avisos.add(aviso);
  return () => avisos.delete(aviso);
}

export const useCarrossel = () =>
  useSyncExternalStore(
    ouvir,
    () => estado,
    () => INICIAL,
  );

/** A foto da Santa Ceia está na tela? */
export const useFotoDaCeia = () => FOTOS[useCarrossel().atual].regua === "ceia";

/** Foto seguinte (1) ou anterior (-1), pulando as da régua que não estão valendo. */
function vizinha(i: number, passo: 1 | -1, valendo: Regua) {
  let n = i;
  do n = (n + passo + FOTOS.length) % FOTOS.length;
  while (FOTOS[n].regua && !valendo[FOTOS[n].regua!]);
  return n;
}

function irPara(foto: number, rapida: boolean) {
  fimDaTroca = performance.now() + (rapida ? EMBACADO_RAPIDO_MS : EMBACADO_MS);
  mudar({ atual: foto, anterior: estado.atual, pedida: null, rapida });
}

/** Vai para a foto pedida assim que ela estiver carregada e nenhuma outra troca estiver acontecendo. */
function atenderPedido() {
  clearTimeout(espera);
  const { pedida, atual } = estado;
  if (pedida === null) return;
  if (pedida === atual) return mudar({ pedida: null });
  const falta = fimDaTroca - performance.now();
  if (falta > 0) espera = setTimeout(atenderPedido, falta);
  else if (carregadas.has(pedida)) irPara(pedida, true);
}

function andar(passo: 1 | -1) {
  const base = estado.pedida ?? estado.atual;
  mudar({ pedida: vizinha(base, passo, estado.regua) });
  atenderPedido();
}

/**
 * Carrossel da abertura. Transição (pedido do dono em 24/12/2026): no fim do tempo a foto vai embaçando,
 * troca no ponto mais embaçado e a nova vai ficando nítida. Só a foto atual e a próxima são baixadas (e a que
 * for pedida pelas setas), e a troca espera a foto carregar. Para durante o culto (`parado`) ou ao pausar.
 */
export function CarrosselDaAbertura({
  pronto,
  parado,
  ceia,
  escola,
  adoracao,
}: {
  /** Já se sabe qual é o próximo culto; antes disso nenhuma foto aparece, para não piscar a foto errada. */
  pronto: boolean;
  parado: boolean;
} & Regua) {
  const { atual, anterior, pedida, rapida, tocando } = useCarrossel();
  const proxima = vizinha(atual, 1, { ceia, escola, adoracao });
  // o tempo da primeira foto só conta depois da animação de entrada, para dar tempo de ler o versículo
  const montada = useFraseMontada();

  const chegou = useRef(false);
  // liga e desliga as fotos da régua; se a que está na tela deixou de valer, passa para a seguinte
  useEffect(() => {
    const regua = { ceia, escola, adoracao };
    const naTela = FOTOS[estado.atual].regua;
    if (naTela && !regua[naTela])
      mudar({
        regua,
        pedida: null,
        anterior: -1,
        atual: vizinha(estado.atual, 1, regua),
      });
    else mudar({ regua });
    // na chegada à página, a foto do próximo culto toma o lugar da primeira
    const doCulto = escola ? "escola" : adoracao ? "adoracao" : null;
    if (pronto && !chegou.current) {
      chegou.current = true;
      if (doCulto && estado.atual === 0 && estado.anterior === -1)
        mudar({ atual: FOTOS.findIndex((f) => f.regua === doCulto) });
    }
  }, [pronto, ceia, escola, adoracao]);

  useEffect(() => {
    if (parado || !tocando || !montada) return;
    let id: ReturnType<typeof setTimeout>;
    const trocar = () => {
      if (document.hidden || !carregadas.has(proxima))
        id = setTimeout(trocar, 500);
      else irPara(proxima, false);
    };
    id = setTimeout(trocar, tempoDaFoto(atual));
    return () => clearTimeout(id);
  }, [parado, tocando, montada, atual, proxima]);

  const animationDuration = `${rapida ? EMBACADO_RAPIDO_MS : EMBACADO_MS}ms`;

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ${pronto ? "opacity-100" : "opacity-0"}`}
    >
      <style>{`
        /* a foto cresce um pouco enquanto está embaçada, para as bordas não aparecerem */
        @keyframes foto-embaca {
          0% { filter: blur(0); transform: none; animation-timing-function: ease-in; }
          42%, 99% { filter: blur(var(--embacado)); transform: scale(1.1); visibility: visible; }
          100% { filter: none; transform: none; visibility: hidden; }
        }
        @keyframes foto-desembaca {
          0%, 36% { opacity: 0; filter: blur(var(--embacado)); transform: scale(1.1); }
          58% { opacity: 1; filter: blur(var(--embacado)); transform: scale(1.1); animation-timing-function: cubic-bezier(0.2, 0.6, 0.3, 1); }
          100% { opacity: 1; filter: blur(0); transform: none; }
        }
        .foto-embaca, .foto-desembaca { --embacado: clamp(12px, 1.8vw, 28px); }
        .foto-embaca { animation: foto-embaca 2.6s both; }
        .foto-desembaca { animation: foto-desembaca 2.6s; }
      `}</style>
      {FOTOS.map((foto, i) => {
        if (![atual, anterior, proxima, pedida].includes(i)) return null;
        return (
          <div
            key={foto.arquivo}
            data-foto={i === atual ? "atual" : undefined}
            style={{ animationDuration }}
            className={`absolute inset-0 ${
              i === atual
                ? `z-[2] ${anterior === -1 ? "" : "foto-desembaca"}`
                : i === anterior
                  ? "foto-embaca z-[1]"
                  : "z-0 opacity-0"
            }`}
          >
            <Image
              src={
                foto.regua
                  ? `/fotos/${foto.arquivo}.jpg`
                  : `/fotos/abertura/${foto.arquivo}.jpg`
              }
              alt=""
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
              onLoad={() => {
                carregadas.add(i);
                atenderPedido();
              }}
              // a da Santa Ceia usa o mesmo corte da hora do culto
              className={`object-cover ${foto.regua === "ceia" ? "object-[32%_50%] md:object-[50%_45%]" : ""}`}
              style={
                foto.posicao ? { objectPosition: foto.posicao } : undefined
              }
            />
          </div>
        );
      })}
    </div>
  );
}

/** Foto de onde vem o versículo: a que está na tela ou, se ela não tem (as da régua), a anterior que tem. */
function fotoDoVersiculo(i: number) {
  if (i < 0) return -1;
  let n = i;
  while (!VERSICULOS[FOTOS[n].arquivo])
    n = (n - 1 + FOTOS.length) % FOTOS.length;
  return n;
}

/**
 * Faixa vinho entre a abertura e os cultos, com o versículo da foto que está na tela (pedido do dono em 24/12/2026;
 * antes o versículo ficava sobre a foto). A cor é a mesma do degradê do pé da foto, para as duas se unirem sem corte.
 * Todos os versículos ocupam o mesmo lugar: a altura é a do maior, e a página não pula quando eles trocam.
 */
export function SecaoVersiculo() {
  const { atual, anterior } = useCarrossel();
  const naTela = fotoDoVersiculo(atual);
  const saindo = fotoDoVersiculo(anterior);
  return (
    <section
      aria-label="Versículo"
      className="relative -mt-px shrink-0 bg-[#6e211c] px-6 pb-4 text-center md:pb-5"
    >
      <style>{`
        @keyframes versiculo-surge { from { opacity: 0; filter: blur(10px); transform: translateY(10px); } }
        @keyframes versiculo-sai { to { opacity: 0; filter: blur(8px); } }
        .versiculo-surge { animation: versiculo-surge 1.4s 1.2s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .versiculo-sai { animation: versiculo-sai 0.7s ease-in both; }
      `}</style>
      {/* o véu escuro da entrada continua por cima da faixa e some junto com o da foto */}
      <div
        aria-hidden
        className={`${VEU_DA_ENTRADA} opacity-0 [#inicio:has([data-veu-da-entrada=sim])+*_&]:opacity-100 [#inicio:has([data-veu-da-entrada=sim])+*_&]:duration-0`}
      />
      <div className="relative mx-auto grid max-w-3xl items-start">
        {FOTOS.map((foto, i) => {
          const v = VERSICULOS[foto.arquivo];
          if (!v) return null;
          return (
            <figure
              key={foto.arquivo}
              aria-hidden={i !== naTela || undefined}
              data-versiculo={i === naTela ? "atual" : undefined}
              className={`[grid-area:1/1] ${i === naTela ? "versiculo-surge" : i === saindo ? "versiculo-sai" : "invisible"}`}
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

/**
 * Passar o dedo na foto troca de foto (pedido do dono em 24/12/2026), como no Instagram e na
 * galeria do celular: para a esquerda adianta, para a direita volta.
 * Para inverter o sentido, basta trocar o sinal de ADIANTA.
 */
const ADIANTA: 1 | -1 = -1;
/** Quanto o dedo precisa andar de lado, em pixels, para valer como troca. */
const ARRASTO_MINIMO = 45;
/** Junto das bordas da tela o gesto é do próprio celular (voltar ou avançar a página). */
const BORDA_DO_CELULAR = 24;

/** Dois toques rápidos na foto param ou continuam a troca automática (pedido do dono em 24/12/2026). */
const ENTRE_TOQUES_MS = 350;
/** O dedo pode tremer até estes pixels e ainda valer como toque. */
const TREMIDA = 12;

function useDedoNaFoto(ligado: boolean, aoDoisToques: () => void) {
  useEffect(() => {
    const area = document.getElementById("inicio");
    if (!ligado || !area) return;
    let inicio: { x: number; y: number; quando: number } | null = null;
    let toque: { x: number; y: number; quando: number } | null = null;
    const comecar = (e: TouchEvent) => {
      const { clientX: x, clientY: y } = e.touches[0];
      const naBorda =
        x < BORDA_DO_CELULAR || x > window.innerWidth - BORDA_DO_CELULAR;
      // o volume da rádio também se arrasta de lado
      const noVolume = (e.target as Element).closest("input");
      inicio =
        e.touches.length > 1 || naBorda || noVolume
          ? null
          : { x, y, quando: performance.now() };
    };
    const soltar = (e: TouchEvent) => {
      if (!inicio) return;
      const { clientX: x, clientY: y } = e.changedTouches[0];
      const dx = x - inicio.x;
      const dy = y - inicio.y;
      const agora = performance.now();
      const demorou = agora - inicio.quando > ENTRE_TOQUES_MS;
      inicio = null;
      if (Math.hypot(dx, dy) <= TREMIDA) {
        const emBotao = (e.target as Element).closest("button, a");
        if (demorou || emBotao) toque = null;
        else if (
          toque &&
          agora - toque.quando <= ENTRE_TOQUES_MS &&
          Math.hypot(x - toque.x, y - toque.y) <= 40
        ) {
          toque = null;
          aoDoisToques();
        } else toque = { x, y, quando: agora };
        return;
      }
      toque = null;
      // só vale o gesto de lado; rolar a página continua igual
      if (Math.abs(dx) < ARRASTO_MINIMO || Math.abs(dx) < Math.abs(dy) * 1.5)
        return;
      andar(dx > 0 === ADIANTA > 0 ? 1 : -1);
    };
    const cancelar = () => {
      inicio = null;
      toque = null;
    };
    area.addEventListener("touchstart", comecar, { passive: true });
    area.addEventListener("touchend", soltar, { passive: true });
    area.addEventListener("touchcancel", cancelar, { passive: true });
    return () => {
      area.removeEventListener("touchstart", comecar);
      area.removeEventListener("touchend", soltar);
      area.removeEventListener("touchcancel", cancelar);
    };
  }, [ligado, aoDoisToques]);
}

const BOTAO =
  "relative grid h-11 cursor-pointer place-items-center rounded-full transition hover:bg-arca-creme/15 active:scale-90 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-arca-mostarda";

/**
 * Controle do carrossel, no canto inferior esquerdo da abertura (pedido do dono em 24/12/2026): voltar uma foto,
 * pausar ou continuar, e avançar. O anel dourado mostra quanto falta para a próxima foto.
 * Mesmo vidro da barra do topo: sem cor, só embaçado (pedido do dono em 24/12/2026).
 * Some durante o culto e enquanto a abertura se monta. No celular o controle não aparece (só para leitor de tela):
 * passa-se o dedo para trocar de foto, e dois toques rápidos param ou continuam (pedido do dono em 24/12/2026).
 */
export function ControleDoCarrossel({ escondido }: { escondido: boolean }) {
  const { atual, tocando } = useCarrossel();
  const montada = useFraseMontada();
  const [avisos, setAvisos] = useState(0);
  const pararOuContinuar = useCallback(() => {
    mudar({ tocando: !estado.tocando });
    setAvisos((n) => n + 1);
  }, []);
  useDedoNaFoto(montada && !escondido, pararOuContinuar);
  if (escondido) return null;
  return (
    <>
      {/* resposta aos dois toques: o símbolo aparece no meio da foto e some */}
      {avisos > 0 && (
        <span
          key={avisos}
          aria-hidden
          className="aviso-do-toque pointer-events-none absolute top-1/2 left-1/2 z-10 grid size-16 place-items-center rounded-full bg-[#2b0c0a]/55 text-arca-creme"
        >
          <style>{`
          .aviso-do-toque { animation: aviso-do-toque 900ms ease-out both; }
          @keyframes aviso-do-toque {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.7); }
            20%, 60% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(1.1); }
          }
        `}</style>
          <PausaOuContinua pausa={!tocando} className="size-7" />
        </span>
      )}
      <div
        role="group"
        aria-label="Fotos da igreja"
        className={`absolute bottom-4 left-4 z-10 flex origin-bottom-left items-center rounded-full text-arca-creme ring-1 ring-arca-creme/15 backdrop-blur-[10px] [&_svg]:drop-shadow-[0_1px_3px_rgba(43,12,10,0.85)] transition-opacity duration-1000 max-md:sr-only md:bottom-6 md:left-6 ${montada ? "opacity-100" : "invisible opacity-0"}`}
      >
        <style>{`@keyframes anel-do-tempo { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }`}</style>
        <button
          type="button"
          onClick={() => andar(-1)}
          aria-label="Foto anterior"
          title="Foto anterior"
          className={`${BOTAO} w-10`}
        >
          <Seta d="M14.5 5.5 8 12l6.5 6.5" />
        </button>
        <button
          type="button"
          onClick={() => mudar({ tocando: !tocando })}
          aria-label={tocando ? "Pausar as fotos" : "Continuar as fotos"}
          title={tocando ? "Pausar as fotos" : "Continuar as fotos"}
          className={`${BOTAO} w-11`}
        >
          <svg
            aria-hidden
            viewBox="0 0 44 44"
            className="absolute inset-0 size-full -rotate-90 fill-none"
          >
            <circle
              cx="22"
              cy="22"
              r="17"
              strokeWidth="1.5"
              className="stroke-arca-mostarda/30"
            />
            {tocando && (
              <circle
                key={`${atual}-${montada}`}
                cx="22"
                cy="22"
                r="17"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100 100"
                className="stroke-arca-mostarda"
                style={{
                  animation: `anel-do-tempo ${tempoDaFoto(atual)}ms linear both`,
                }}
              />
            )}
          </svg>
          <PausaOuContinua pausa={tocando} className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => andar(1)}
          aria-label="Próxima foto"
          title="Próxima foto"
          className={`${BOTAO} w-10`}
        >
          <Seta d="M9.5 5.5 16 12l-6.5 6.5" />
        </button>
      </div>
    </>
  );
}

function PausaOuContinua({
  pausa,
  className,
}: {
  pausa: boolean;
  className: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`fill-current ${className}`}
    >
      {pausa ? (
        <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
      ) : (
        <path d="M8 4.8v14.4L19.5 12z" />
      )}
    </svg>
  );
}

function Seta({ d }: { d: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5 fill-none stroke-current stroke-2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}
