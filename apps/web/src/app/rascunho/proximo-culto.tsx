"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import {
  CarrosselDaAbertura,
  ControleDoCarrossel,
  useCarrossel,
  useFotoDaCeia,
} from "./carrossel-abertura";
import {
  CULTO_DE_ADORACAO,
  cultos,
  DIAS,
  ESCOLA_DOMINICAL,
  hora,
  SANTA_CEIA,
} from "./dados";
import { useFraseMontada } from "./frase-montada";
import { diaDaCeia, semanaDaCeia } from "./semana-da-ceia";
import { temVideoDoCulto, VideoDoCulto } from "./transmissao";

type Proximo = {
  quando: string;
  nome: string;
  agora: boolean;
  /** Falta meia hora ou menos para o culto começar: a foto do culto já começa a carregar. */
  emBreve: boolean;
  /** Início e fim do culto (relógio do computador, em milissegundos). */
  inicioMs: number;
  fimMs: number;
  inicio: string;
  fim: string;
  /** Dia da semana por extenso (ex.: "Terça-feira") e detalhe do culto (ex.: "Campanha de Oração"). */
  dia: string;
  detalhe?: string;
  /** Data por extenso, ex.: "23 de dezembro". */
  data: string;
  /** O dia tem mais de um culto (ex.: domingo e terça): a abertura mostra também o horário. */
  doisNoDia: boolean;
};

/** Data/hora atual no fuso de São Paulo. */
function agoraSP() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const v = (t: string) => Number(partes.find((p) => p.type === t)?.value);
  return new Date(
    Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute")),
  );
}

const minutos = (h: string) => {
  const [hh, mm] = h.split(":").map(Number);
  return hh * 60 + mm;
};

/** O próximo culto; com `soNome`, o próximo com aquele nome (só para as páginas de simulação). */
function calcular(soNome?: string): Proximo | null {
  const agora = agoraSP();
  const minAgora = agora.getUTCHours() * 60 + agora.getUTCMinutes();
  for (let d = 0; d < (soNome ? 15 : 8); d++) {
    const data = new Date(agora.getTime() + d * 86400000);
    const dia = data.getUTCDay();
    const segundoDomingo =
      dia === 0 && data.getUTCDate() >= 8 && data.getUTCDate() <= 14;
    const doDia = cultos
      .filter((c) => c.dia === dia)
      .sort((a, b) => minutos(a.inicio) - minutos(b.inicio));
    for (const c of doDia) {
      if (d === 0 && minutos(c.fim) <= minAgora) continue;
      const nome =
        segundoDomingo && c.inicio === SANTA_CEIA.inicio
          ? SANTA_CEIA.nome
          : c.nome;
      if (soNome && nome !== soNome) continue;
      const emAndamento = d === 0 && minutos(c.inicio) <= minAgora;
      const rotuloDia = d === 0 ? "Hoje" : d === 1 ? "Amanhã" : DIAS[dia];
      // início e fim no relógio do computador: diferença em minutos a partir de agora (fuso de São Paulo)
      const segundos = new Date().getSeconds() * 1000;
      const inicioMs =
        Date.now() -
        segundos +
        (d * 1440 + minutos(c.inicio) - minAgora) * 60_000;
      const fimMs = inicioMs + (minutos(c.fim) - minutos(c.inicio)) * 60_000;
      return {
        quando: emAndamento
          ? `Agora, até ${hora(c.fim)}`
          : `${rotuloDia}, às ${hora(c.inicio)}`,
        nome,
        agora: emAndamento,
        emBreve: !emAndamento && inicioMs - Date.now() <= 30 * 60_000,
        inicioMs,
        fimMs,
        inicio: c.inicio,
        fim: c.fim,
        dia: dia === 0 || dia === 6 ? DIAS[dia] : `${DIAS[dia]}-feira`,
        detalhe: c.detalhe,
        data: new Intl.DateTimeFormat("pt-BR", {
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        }).format(data),
        doisNoDia: doDia.length > 1,
      };
    }
  }
  return null;
}

/** Para conferir fora do horário: /rascunho?culto=agora e a página /previa-culto simulam culto acontecendo. */
function simulandoCulto() {
  return (
    paginaAtual() === "/previa-culto" ||
    new URLSearchParams(window.location.search).get("culto") === "agora"
  );
}

/** Endereço da página, sem a barra do fim. */
const paginaAtual = () => window.location.pathname.replace(/\/$/, "");

/** Para conferir fora do horário: as páginas /rascunho/santa-ceia e /previa-santa-ceia simulam a Santa Ceia acontecendo. */
function simulandoCeia() {
  const pagina = paginaAtual();
  return pagina.endsWith("/santa-ceia") || pagina === "/previa-santa-ceia";
}

/** Data da próxima Santa Ceia por extenso, ex.: "10 de janeiro". */
export function dataDaProximaCeia() {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(diaDaCeia(agoraSP(), SANTA_CEIA.fim));
}

/** Páginas de simulação: /rascunho/escola-dominical e /rascunho/culto-de-adoracao fingem que o próximo culto é aquele. */
function cultoSimulado() {
  const pagina = paginaAtual();
  if (pagina.endsWith("/escola-dominical")) return ESCOLA_DOMINICAL;
  if (pagina.endsWith("/culto-de-adoracao") || pagina === "/previa-culto")
    return CULTO_DE_ADORACAO;
  // /rascunho?nome=manha (ou tarde, noite, ensino...): o próximo culto com essa palavra no nome; serve junto com culto=agora
  const nome = new URLSearchParams(window.location.search).get("nome");
  const simples = (t: string) =>
    t
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  if (nome)
    return cultos.find((c) => simples(c.nome).includes(simples(nome)))?.nome;
}

function simularCeia(p: Proximo): Proximo {
  const duracao =
    (minutos(SANTA_CEIA.fim) - minutos(SANTA_CEIA.inicio)) * 60_000;
  return {
    ...simular({ ...p, fimMs: p.inicioMs + duracao }),
    nome: SANTA_CEIA.nome,
    detalhe: undefined,
    dia: DIAS[0],
    data: dataDaProximaCeia(),
    inicio: SANTA_CEIA.inicio,
    fim: SANTA_CEIA.fim,
  };
}

/** Na simulação, o culto começou há um tempo (cerca de 38% já passou), fixado na primeira vez. */
let inicioSimulado: number | null = null;
function simular(p: Proximo): Proximo {
  const duracao = p.fimMs - p.inicioMs;
  inicioSimulado ??= Date.now() - duracao * 0.38;
  const inicio = new Date(inicioSimulado);
  const fim = new Date(inicioSimulado + duracao);
  const hm = (d: Date) =>
    `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  return {
    ...p,
    agora: true,
    emBreve: false,
    quando: "Agora",
    inicioMs: inicioSimulado,
    fimMs: inicioSimulado + duracao,
    inicio: hm(inicio),
    fim: hm(fim),
  };
}

/**
 * Chama "fn" agora e depois na virada de cada minuto do relógio (com 0,2 s de folga), em vez de 60 s
 * contados a partir da abertura da página. Assim o culto entra e sai do ao vivo nos primeiros segundos
 * do minuto certo (pedido do dono em 22/12/2026). Quando a pessoa volta para a aba, confere na hora.
 * Devolve a função que desliga tudo.
 */
export function aCadaMinuto(fn: () => void) {
  let id: ReturnType<typeof setTimeout>;
  const agendar = () => {
    id = setTimeout(
      () => {
        fn();
        agendar();
      },
      60_000 - (Date.now() % 60_000) + 200,
    );
  };
  const aoVoltar = () => {
    if (document.visibilityState === "visible") fn();
  };
  fn();
  agendar();
  document.addEventListener("visibilitychange", aoVoltar);
  return () => {
    clearTimeout(id);
    document.removeEventListener("visibilitychange", aoVoltar);
  };
}

export function useProximoCulto() {
  const [proximo, setProximo] = useState<Proximo | null>(null);

  useEffect(() => {
    const atualizar = () => {
      const p = calcular(cultoSimulado());
      if (p && simulandoCeia()) setProximo(simularCeia(p));
      // a prévia para aprovação mostra o horário de verdade do culto (18h às 20h), e não o da simulação
      else if (p && paginaAtual() === "/previa-culto")
        setProximo({ ...simular(p), inicio: p.inicio, fim: p.fim });
      else setProximo(simulandoCulto() && p ? simular(p) : p);
    };
    return aCadaMinuto(atualizar);
  }, []);

  return proximo;
}

/**
 * Alto de todas as fotos da abertura igual ao da Santa Ceia (pedido do dono em 24/12/2026): vinho escuro na largura
 * toda, atrás do menu e do título, sumindo aos poucos.
 */
function VeuDoAlto() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(43,12,10,0.72)_0%,rgba(43,12,10,0.42)_24%,transparent_42%)]" />
  );
}

/**
 * Canto de baixo à direita das fotos do carrossel igual ao da Santa Ceia (pedido do dono em 24/12/2026): vinho escuro só
 * no pé e no canto, atrás da frase do culto e da rádio; o resto da foto fica à mostra.
 */
function VeuDoCanto() {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_74%,rgba(43,12,10,0.55)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_100%,rgba(43,12,10,0.7)_0%,rgba(43,12,10,0.3)_22%,transparent_40%)]" />
    </>
  );
}

/** Degradês da Santa Ceia: os mesmos na hora do culto e no carrossel. */
function VeusDaCeia() {
  return (
    <>
      {/* a foto é clara: vinho no alto (título), embaixo e no canto direito (frase do culto e rádio); o pão e o cálice ficam à mostra */}
      <div className="absolute inset-0 bg-[#2b0c0a]/10" />
      <VeuDoAlto />
      <VeuDoCanto />
      {/* vinho que nasce no canto inferior esquerdo e some perto de "MARCOS 16" na Bíblia (pedido do dono em 23/12/2026) */}
      <div className="absolute inset-0 bg-[radial-gradient(115%_58%_at_0%_100%,rgba(84,26,21,0.96)_0%,rgba(84,26,21,0.9)_50%,rgba(84,26,21,0.62)_74%,transparent_100%)] md:bg-[radial-gradient(47%_62%_at_0%_100%,rgba(84,26,21,0.96)_0%,rgba(84,26,21,0.9)_50%,rgba(84,26,21,0.62)_74%,transparent_100%)]" />
    </>
  );
}

/**
 * Para conferir fora da data: a página /rascunho simula a semana da Santa Ceia (pedido do dono em 24/12/2026).
 * Vale só nesse endereço: no site de verdade, quem manda é a data. /rascunho?ceia=nao desliga a simulação.
 */
function simulandoSemanaDaCeia() {
  return (
    window.location.pathname.replace(/\/$/, "").endsWith("/rascunho") &&
    new URLSearchParams(window.location.search).get("ceia") !== "nao"
  );
}

function useSemanaDaCeia() {
  const [sim, setSim] = useState(false);
  useEffect(
    () =>
      aCadaMinuto(() =>
        setSim(
          simulandoSemanaDaCeia() || semanaDaCeia(agoraSP(), SANTA_CEIA.inicio),
        ),
      ),
    [],
  );
  return sim;
}

/**
 * Fundo da abertura na hora do culto: foto do culto com degradê
 * do transparente (esquerda) para o bordô (direita).
 */
export function FundoCulto() {
  const proximo = useProximoCulto();
  // no culto e na meia hora antes, a foto do culto carrega na hora e com prioridade, para a troca não atrasar (pedido do dono em 22/12/2026)
  const perto = !!proximo && (proximo.agora || proximo.emBreve);
  // com o ID do canal em dados.ts, na hora do culto a transmissão do YouTube cobre a foto (pedido do dono em 22/12/2026)
  const comVideo = temVideoDoCulto && !!proximo?.agora;
  // na Santa Ceia, o fundo é a foto do pão e do cálice (enviada pelo dono em 23/12/2026)
  const ceia = proximo?.nome === SANTA_CEIA.nome;
  return (
    <div
      aria-hidden={!comVideo || undefined}
      className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${proximo?.agora ? "opacity-100" : "opacity-0"}`}
    >
      {ceia ? (
        <Image
          src="/fotos/santa-ceia.jpg"
          alt=""
          fill
          sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
          loading={perto ? "eager" : "lazy"}
          fetchPriority={perto ? "high" : "auto"}
          className="object-cover object-[32%_50%] md:object-[50%_45%]"
        />
      ) : (
        <>
          {/* Foto de culto do Instagram da igreja (@iemparcasagrada, 10/06/2020), foto inteira (como a original)
          e com nitidez leve; uso aprovado pelo dono. A foto da Bíblia continua em /fotos/biblia-aberta.jpg. */}
          {/* Laterais: a própria foto ampliada e desfocada preenche a largura da página */}
          <Image
            src="/fotos/culto-igreja-melhorada.jpg"
            alt=""
            fill
            sizes="100vw"
            loading={perto ? "eager" : "lazy"}
            fetchPriority={perto ? "high" : "auto"}
            className="scale-110 object-cover blur-2xl brightness-75"
          />
          {/* Foto inteira, na altura da seção, sem cortes, com as bordas suavizadas */}
          <div className="absolute inset-y-0 left-[43%] aspect-square h-full -translate-x-1/2 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
            <Image
              src="/fotos/culto-igreja-melhorada.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              loading={perto ? "eager" : "lazy"}
              fetchPriority={perto ? "high" : "auto"}
              className="object-cover"
            />
          </div>
        </>
      )}
      {comVideo ? (
        <>
          {/* a foto fica embaixo enquanto o vídeo carrega; depois o vídeo cobre tudo */}
          <VideoDoCulto />
          {/* degradês mais leves sobre o vídeo: vinho no alto (título) e embaixo (frase do culto e rádio) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(110,33,28,0.75)_0%,rgba(110,33,28,0.5)_30%,rgba(110,33,28,0.15)_50%,transparent_60%,transparent_70%,rgba(110,33,28,0.7)_100%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,transparent_55%,rgba(110,33,28,0.35)_100%)]"
          />
        </>
      ) : ceia ? (
        <VeusDaCeia />
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#6e211c]/55 to-[#6e211c]/95" />
          <VeuDoAlto />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2b0c0a] via-transparent to-transparent" />
        </>
      )}
    </div>
  );
}

/**
 * Conteúdo da abertura (brasão, nome, próximo culto e botões).
 * Na hora do culto fica escondido (mantendo a altura), e só aparecem a foto e o degradê.
 */
/**
 * Fundo da abertura fora da hora do culto: carrossel com fotos da igreja (enviadas pelo dono em 24/12/2026),
 * com o mesmo degradê da hora do culto.
 */
export function FundoForaDoCulto() {
  const proximo = useProximoCulto();
  const emCulto = proximo?.agora ?? false;
  const proximoNome = emCulto ? undefined : proximo?.nome;
  // depois das animações da abertura, o véu vinho recua e a foto fica quase toda à mostra
  const montada = useFraseMontada();
  // com o carrossel pausado, o movimento lento da foto e da luz também para
  const animationPlayState = useCarrossel().tocando ? "running" : "paused";
  // na semana da Santa Ceia a foto dela entra no carrossel; quando está na tela, os degradês passam a ser os dela
  const comCeia = useSemanaDaCeia();
  const naCeia = useFotoDaCeia();
  const trocaDeVeus = "transition-opacity delay-300 duration-[1400ms]";
  return (
    <div
      aria-hidden
      className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${emCulto ? "opacity-0" : "opacity-100"}`}
    >
      {/* "Foto viva": a foto aproxima e passeia bem devagar, e uma luz quente respira por cima */}
      <style>{`
        @keyframes foto-viva {
          0% { transform: scale(1.04) translate(0, 0); }
          50% { transform: scale(1.14) translate(-2%, -1.5%); }
          100% { transform: scale(1.07) translate(1.5%, 1%); }
        }
        @keyframes luz-viva {
          0%, 100% { opacity: 0.25; transform: translate(-6%, -4%) scale(1); }
          50% { opacity: 0.55; transform: translate(6%, 3%) scale(1.15); }
        }
        .foto-viva { animation: foto-viva 28s ease-in-out infinite alternate; will-change: transform; }
        .luz-viva { animation: luz-viva 14s ease-in-out infinite; }
      `}</style>
      <div
        className="foto-viva absolute inset-0"
        style={{ animationPlayState }}
      >
        <CarrosselDaAbertura
          pronto={proximo !== null}
          parado={emCulto}
          ceia={comCeia}
          escola={proximoNome === ESCOLA_DOMINICAL}
          adoracao={proximoNome === CULTO_DE_ADORACAO}
        />
      </div>
      <div
        style={{ animationPlayState }}
        className="luz-viva pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_35%_30%,rgba(255,214,150,0.55)_0%,transparent_55%)] mix-blend-soft-light"
      />
      {comCeia && (
        <div
          className={`absolute inset-0 ${trocaDeVeus} ${naCeia ? "opacity-100" : "opacity-0"}`}
        >
          <VeusDaCeia />
        </div>
      )}
      <div
        className={`absolute inset-0 ${trocaDeVeus} ${naCeia ? "opacity-0" : "opacity-100"}`}
      >
        {/* durante as animações: transparente à esquerda, o vinho da seção Ministérios à direita (pedido do dono em 21/12/2026) */}
        <div
          className={`absolute inset-0 bg-gradient-to-r from-transparent via-[#6e211c]/55 to-[#6e211c]/95 transition-opacity duration-[2500ms] ${montada ? "opacity-0" : "opacity-100"}`}
        />
        <VeuDoAlto />
        {/* durante as animações: escuro embaixo e um pouco no alto */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-[#2b0c0a] via-transparent to-[#2b0c0a]/40 transition-opacity duration-[2500ms] ${montada ? "opacity-0" : "opacity-100"}`}
        />
        {/* depois das animações: o vinho só no pé e no canto da frase do culto, como na Santa Ceia */}
        <div
          className={`absolute inset-0 transition-opacity duration-[2500ms] ${montada ? "opacity-100" : "opacity-0"}`}
        >
          <VeuDoCanto />
        </div>
      </div>
    </div>
  );
}

/** Controle do carrossel: só fora da hora do culto. */
export function BotaoDoCarrossel() {
  const emCulto = useProximoCulto()?.agora ?? false;
  return <ControleDoCarrossel escondido={emCulto} />;
}

export function ConteudoForaDoCulto({ children }: { children: ReactNode }) {
  // Pedido do dono (20/12/2026): a abertura mostra só a foto; emblema, título e próximo culto ficam
  // escondidos (guardando a altura da seção). O próximo culto aparece acima da rádio.
  return (
    <div aria-hidden className="invisible opacity-0">
      {children}
    </div>
  );
}

export function ProximoCulto() {
  const proximo = useProximoCulto();

  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-arca-mostarda/30 bg-[#95352c]/30 px-5 py-4 text-center backdrop-blur-sm">
      <p className="font-display text-[0.7rem] font-bold tracking-[0.25em] text-arca-mostarda uppercase">
        {proximo?.agora ? "Culto acontecendo" : "Próximo culto"}
      </p>
      <p className="mt-1 min-h-[1.75rem] font-elegante text-2xl font-semibold text-arca-creme">
        {proximo ? proximo.nome : " "}
      </p>
      <p className="min-h-5 text-sm text-arca-creme/75">
        {proximo ? proximo.quando : " "}
      </p>
    </div>
  );
}

/**
 * Durante a Santa Ceia: a frase no canto inferior esquerdo, sobre um degradê do vinho para o transparente
 * (pedido do dono em 23/12/2026; o degradê fica no FundoCulto). Com o vídeo ao vivo no fundo, não aparece.
 * Fora do culto, aparece junto com a foto da Santa Ceia no carrossel, sem nada de "ao vivo": surge depois do
 * embaçado, fica parada e sai embaçando com a foto (pedido do dono em 24/12/2026).
 */
export function FraseDaCeia() {
  const proximo = useProximoCulto();
  const naFoto = useFotoDaCeia();
  // guarda a frase na tela enquanto ela sai com a foto
  const [mostrando, setMostrando] = useState(false);
  if (naFoto && !mostrando) setMostrando(true);
  const aoVivo =
    !!proximo?.agora && proximo.nome === SANTA_CEIA.nome && !temVideoDoCulto;
  const noCarrossel = !proximo?.agora && mostrando;
  if (!aoVivo && !noCarrossel) return null;
  // no carrossel, espera a foto desembaçar
  const espera = aoVivo ? 500 : 1100;
  return (
    <div
      key={aoVivo ? "ao-vivo" : "carrossel"}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && !naFoto) setMostrando(false);
      }}
      className={`${aoVivo ? "max-md:[@media(max-height:620px)]:bottom-[8.25rem] max-md:[@media(min-height:621px)_and_(max-height:760px)]:bottom-[10.5rem]" : "ceia-unica max-md:[@media(max-height:620px)]:bottom-[13rem]"} ${aoVivo || naFoto ? "" : "opacity-0 blur-md"} transition-[opacity,filter] duration-700 pointer-events-none absolute bottom-[14.5rem] left-5 text-left font-display leading-[1.1] drop-shadow-[0_1px_6px_rgba(43,12,10,0.85)] md:bottom-[24%] md:left-[5%] max-md:[@media(max-height:620px)]:origin-bottom-left max-md:[@media(max-height:620px)]:scale-[0.82]`}
    >
      {/* "Revelação com luz", em ciclo (pedido do dono em 23/12/2026): as letras surgem de um desfoque, a segunda linha se abre e um brilho passa por ela
          (roda mesmo com "Reduzir Movimento" ligado, como os outros efeitos da abertura: decisão do dono) */}
      <style>{`
        /* ciclo de 18 s: surge (2,5 s), fica parada na tela com o brilho (cerca de 14 s), some (1,5 s) e logo recomeça */
        @keyframes ceia-letra {
          0% { opacity: 0; filter: blur(14px); transform: translateY(0.35em) scale(1.15); animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
          6.2%, 88.9% { opacity: 1; filter: blur(0); transform: none; animation-timing-function: ease-in; }
          93.3%, 100% { opacity: 0; filter: blur(12px); transform: translateY(-0.25em); }
        }
        @keyframes ceia-abrir {
          0%, 5.3% { opacity: 0; filter: blur(0); clip-path: inset(-20% 100% -20% 0); animation-timing-function: cubic-bezier(0.65, 0, 0.2, 1); }
          13.3%, 90.6% { opacity: 1; filter: blur(0); clip-path: inset(-20% -5% -20% 0); animation-timing-function: ease-in; }
          96.1%, 100% { opacity: 0; filter: blur(10px); clip-path: inset(-20% -5% -20% 0); }
        }
        @keyframes ceia-brilho {
          0%, 18% { background-position: 100% 0; animation-timing-function: ease-in-out; }
          39%, 100% { background-position: 0% 0; }
        }
        .ceia-letra { display: inline-block; white-space: pre; animation: ceia-letra 18s 500ms infinite both; }
        .ceia-luz {
          background: linear-gradient(100deg, #f3d27a 0%, #f3d27a 42%, #fffbea 50%, #f3d27a 58%, #f3d27a 100%) 100% 0 / 300% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: ceia-abrir 18s 500ms infinite both, ceia-brilho 18s 500ms infinite both;
        }
        /* no carrossel: a mesma entrada e o mesmo brilho, uma vez só */
        @keyframes ceia-letra-entra { from { opacity: 0; filter: blur(14px); transform: translateY(0.35em) scale(1.15); } }
        @keyframes ceia-abre { from { opacity: 0; clip-path: inset(-20% 100% -20% 0); } to { clip-path: inset(-20% -5% -20% 0); } }
        @keyframes ceia-brilha { to { background-position: 0% 0; } }
        .ceia-unica .ceia-letra { animation: ceia-letra-entra 1.1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .ceia-unica .ceia-luz { animation: ceia-abre 1.45s 2.05s cubic-bezier(0.65, 0, 0.2, 1) both, ceia-brilha 3.8s 4.3s ease-in-out both; }
      `}</style>
      <p>
        <span className="sr-only">Santa Ceia com o Senhor Jesus</span>
        <span
          aria-hidden
          className="block text-[2.5rem] font-medium text-arca-creme md:text-[clamp(3rem,4.6vw,4.75rem)]"
        >
          {[..."Santa Ceia"].map((letra, n) => (
            <span
              key={n}
              className="ceia-letra"
              style={{ animationDelay: `${espera + n * 90}ms` }}
            >
              {letra}
            </span>
          ))}
        </span>
        <span
          aria-hidden
          className="ceia-luz -mt-1 block w-fit py-1 pr-2 text-[1.65rem] italic md:text-[clamp(2rem,3vw,3.1rem)]"
        >
          com o Senhor Jesus
        </span>
      </p>
    </div>
  );
}

/** Mostra o conteúdo só na hora do culto (por exemplo, o título no topo da seção). */
export function SoNoCulto({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const emCulto = useProximoCulto()?.agora ?? false;
  if (!emCulto) return null;
  return <div className={className}>{children}</div>;
}

/**
 * Barra do culto ao vivo: quanto do culto já passou, com brilho dourado correndo,
 * uma luz na ponta e uma frase para cada momento. Atualiza a cada segundo.
 */
export function BarraDoCulto() {
  const proximo = useProximoCulto();
  const [agora, setAgora] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!proximo?.agora) return null;
  const total = proximo.fimMs - proximo.inicioMs;
  const fracao = Math.min(1, Math.max(0, (agora - proximo.inicioMs) / total));
  const porcento = Math.floor(fracao * 100);
  const faltam = Math.max(0, Math.ceil((proximo.fimMs - agora) / 60_000));
  // a frase muda conforme o momento do culto, sem passar pressa (pedido do dono em 23/12/2026)
  const passaram = Math.max(0, Math.floor((agora - proximo.inicioMs) / 60_000));
  const textoTempo =
    faltam === 0
      ? "Encerrando"
      : passaram === 0
        ? "Estamos começando"
        : faltam <= 15
          ? "Momentos finais"
          : passaram < 60
            ? `Começamos há ${passaram} min`
            : "Ainda dá tempo de participar";

  return (
    <div className="mx-auto mt-4 w-[min(85vw,22rem)]">
      <style>{`
        @keyframes culto-brilho { from { background-position: 200% 0 } to { background-position: -200% 0 } }
        @keyframes culto-faisca { 0%, 100% { opacity: .35; transform: scale(.8) } 50% { opacity: 1; transform: scale(1.25) } }
      `}</style>
      <div
        role="progressbar"
        aria-label="Quanto do culto já passou"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={porcento}
        aria-valuetext={textoTempo}
        className="relative h-2 rounded-full border border-arca-mostarda/25 bg-black/40 shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] backdrop-blur-sm"
      >
        {/* marcas de 25%, 50% e 75% */}
        {[25, 50, 75].map((m) => (
          <span
            key={m}
            aria-hidden
            className="absolute top-1/2 h-1 w-px -translate-y-1/2 bg-arca-creme/25"
            style={{ left: `${m}%` }}
          />
        ))}
        {/* parte que já passou: ouro com um brilho correndo */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 overflow-hidden rounded-full shadow-[0_0_12px_rgba(243,210,122,0.55)] transition-[width] duration-1000 ease-linear"
          style={{ width: `${fracao * 100}%` }}
        >
          <div
            className="size-full motion-safe:animate-[culto-brilho_3.5s_linear_infinite]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #8a5a1c 0%, #c9962e 30%, #f3d27a 45%, #fff3cf 50%, #f3d27a 55%, #c9962e 70%, #8a5a1c 100%)",
              backgroundSize: "200% 100%",
            }}
          />
        </div>
        {/* luz na ponta */}
        <span
          aria-hidden
          className="absolute top-1/2 grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center transition-[left] duration-1000 ease-linear"
          style={{ left: `${fracao * 100}%` }}
        >
          <span className="absolute size-4 rounded-full bg-arca-mostarda/40 blur-[3px] motion-safe:animate-[culto-faisca_1.6s_ease-in-out_infinite]" />
          <span className="relative size-2 rounded-full bg-[#fff3cf] shadow-[0_0_8px_2px_rgba(243,210,122,0.9)]" />
        </span>
      </div>
      <div
        className={`mt-2 flex items-center justify-between font-numero text-[11px] tabular-nums ${
          // a foto da Santa Ceia é clara: letra mais forte e com sombra
          proximo.nome === SANTA_CEIA.nome
            ? "text-arca-creme [text-shadow:0_1px_4px_rgba(20,5,4,0.95),0_0_10px_rgba(20,5,4,0.8)]"
            : "text-arca-creme/70"
        }`}
      >
        <span>{hora(proximo.inicio)}</span>
        <span className="font-semibold tracking-[0.12em] text-arca-creme uppercase">
          {textoTempo}
        </span>
        <span>{hora(proximo.fim)}</span>
      </div>
    </div>
  );
}
