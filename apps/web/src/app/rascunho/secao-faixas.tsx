"use client";

import { useSyncExternalStore } from "react";
import { cultos, hora, SANTA_CEIA } from "./dados";
import { useProximoCulto } from "./proximo-culto";

/**
 * Seção dos cultos em faixas (molde enviado pelo dono em 21/12/2026, com a paleta da Arca):
 * uma faixa larga por dia de culto, só com cor (sem fotos, pedido do dono em 21/12/2026), alternando o lado do texto,
 * rótulo pequeno, título grande em maiúsculas e os horários (sem botão, pedido do dono em 21/12/2026).
 * Todas as faixas usam o mesmo degradê creme para dourado (pedido do dono em 21/12/2026), sem linha entre elas;
 * o degradê fica dourado do lado do texto e vai clareando (creme) para o outro lado, invertendo a cada faixa. No fim, uma frase centralizada e a Santa Ceia.
 */

type Faixa = {
  dia: number;
  rotulo: string;
  titulo: [string, string];
  /** cores da faixa: fundo, texto e rótulo */
  fundo: string;
  texto: string;
  suave: string;
};

const FAIXAS: Faixa[] = [
  {
    dia: 2,
    rotulo: "Terça-feira · Campanha de Oração",
    titulo: ["Com Deus,", "com propósito."],
    fundo: "from-[#eadcc0] via-[#eadcc0] via-75% to-[#e6cf9f]",
    texto: "text-[#541a15]",
    suave: "text-[#8f5f10]",
  },
  {
    dia: 3,
    rotulo: "Quarta-feira · Campanha de Oração",
    titulo: ["Uma pausa", "na sua tarde."],
    fundo: "from-[#eadcc0] via-[#eadcc0] via-75% to-[#e6cf9f]",
    texto: "text-[#541a15]",
    suave: "text-[#8f5f10]",
  },
  {
    dia: 4,
    rotulo: "Quinta-feira · Culto de Ensino",
    titulo: ["Firmados", "na Palavra."],
    fundo: "from-[#eadcc0] via-[#eadcc0] via-75% to-[#e6cf9f]",
    texto: "text-[#541a15]",
    suave: "text-[#8f5f10]",
  },
  {
    dia: 0,
    rotulo: "Domingo · Escola Dominical e Culto de Adoração",
    titulo: ["Adorar", "em família."],
    fundo: "from-[#eadcc0] via-[#eadcc0] via-75% to-[#e6cf9f]",
    texto: "text-[#541a15]",
    suave: "text-[#8f5f10]",
  },
];

const minutos = (h: string) => {
  const [hh, mm] = h.split(":").map(Number);
  return hh * 60 + mm;
};

const SEMANA = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
];
const MESES = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

/** hoje em São Paulo, como texto "ano-mês-dia-minutos" (texto para o React comparar sem recalcular a tela) */
function agoraSP() {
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
  return `${v("year")}-${v("month")}-${v("day")}-${v("hour") * 60 + v("minute")}`;
}

/** próxima data do dia da semana: hoje, se o último culto do dia ainda não acabou; senão, na semana seguinte */
function proximaData(agora: string, dia: number, fimMin: number) {
  const [a, m, d, min] = agora.split("-").map(Number);
  const hoje = new Date(Date.UTC(a, m - 1, d));
  let dif = (dia - hoje.getUTCDay() + 7) % 7;
  if (dif === 0 && min >= fimMin) dif = 7;
  const data = new Date(hoje.getTime() + dif * 86400000);
  return `${data.getUTCDate()} ${MESES[data.getUTCMonth()]}`;
}

export function SecaoFaixas() {
  const agora = useSyncExternalStore(
    () => () => {},
    agoraSP,
    () => null,
  );
  const proximo = useProximoCulto();
  const diaProximo = proximo
    ? cultos.find(
        (c) =>
          c.nome === proximo.nome ||
          (proximo.nome === SANTA_CEIA.nome && c.dia === 0),
      )?.dia
    : undefined;

  return (
    <section id="cultos-faixas" aria-label="Cultos da Arca Sagrada">
      {FAIXAS.map((f, i) => {
        // alterna: texto à esquerda (a primeira), depois texto à direita
        const invertida = i % 2 === 1;
        const doDia = cultos
          .filter((c) => c.dia === f.dia)
          .sort((a, b) => minutos(a.inicio) - minutos(b.inicio));
        const ehProximo = diaProximo === f.dia;
        const direcao = invertida ? "bg-gradient-to-r" : "bg-gradient-to-l";
        // a primeira faixa nasce do cabeçalho: em cima, o fundo do cabeçalho; embaixo, o degradê das faixas
        const primeira = i === 0;
        const ultima = i === FAIXAS.length - 1;
        const fimDoDia = doDia.length
          ? minutos(doDia[doDia.length - 1].fim)
          : 0;
        const data = agora ? proximaData(agora, f.dia, fimDoDia) : null;
        return (
          <article
            key={f.dia}
            className={`group relative isolate overflow-hidden ${primeira ? "" : `${f.fundo} ${direcao}`} ${f.texto}`}
          >
            {primeira && (
              <div
                aria-hidden
                className={`absolute inset-0 -z-10 ${f.fundo} ${direcao} [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.04)_20%,rgba(0,0,0,0.15)_38%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.6)_72%,rgba(0,0,0,0.85)_88%,black_100%)]`}
              />
            )}
            {/* linha do tempo vertical no centro (só no computador): ponto em cada faixa, com o dia da semana e a data do lado vazio */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <span
                className={`absolute left-1/2 w-px -translate-x-1/2 bg-[#b47f1a]/40 ${primeira ? "top-1/2" : "top-0"} ${ultima ? "bottom-1/2" : "bottom-0"}`}
              />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                {ehProximo ? (
                  // culto da vez: o mesmo ponto da linha do tempo de baixo (dourado, anel claro, miolo creme), pulsando
                  <span className="relative grid size-6 place-items-center rounded-full bg-[#e3b23c] ring-[3px] ring-[#e3b23c]/30">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#e3b23c]/60 motion-reduce:hidden" />
                    <span className="size-1.5 rounded-full bg-arca-creme" />
                  </span>
                ) : (
                  <span className="block size-3.5 rounded-full border-2 border-[#b47f1a] bg-[#eadcc0]" />
                )}
              </span>
              <span
                className={`absolute top-1/2 -translate-y-1/2 ${invertida ? "right-[calc(50%+1.5rem)] text-right" : "left-[calc(50%+1.5rem)]"}`}
              >
                <span className="block text-[11px] font-bold tracking-[0.28em] text-[#8f5f10] uppercase">
                  {SEMANA[f.dia]}
                </span>
                {data && (
                  <span className="block font-display text-2xl font-semibold text-[#541a15]">
                    {data}
                  </span>
                )}
                {/* no computador, o selo Próximo/Ao vivo fica junto da data */}
                {ehProximo && (
                  <span
                    className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-bold tracking-[0.15em] uppercase ${
                      proximo?.agora
                        ? "bg-red-600 text-white"
                        : "bg-[#e3b23c] text-[#541a15]"
                    }`}
                  >
                    {proximo?.agora ? "Ao vivo" : "Próximo"}
                  </span>
                )}
              </span>
            </div>
            <div
              className={`mx-auto flex min-h-[8rem] max-w-5xl flex-col justify-center px-6 py-5 md:min-h-[9rem] md:px-10 ${invertida ? "items-end text-right" : ""}`}
            >
              <div className="md:w-[calc(50%-3rem)]">
                <p
                  className={`flex items-center gap-2 ${invertida ? "justify-end" : ""} text-xs font-bold tracking-[0.28em] uppercase ${f.suave}`}
                >
                  {/* fio dourado antes do rótulo (dá destaque sem pesar) */}
                  {!invertida && (
                    <span
                      aria-hidden
                      className="h-px w-8 shrink-0 bg-[#b47f1a]"
                    />
                  )}
                  {/* o dia da semana já está na linha do tempo; no celular (sem linha) ele continua no rótulo */}
                  <span>
                    <span className="md:hidden">
                      {f.rotulo.split(" · ")[0]} ·{" "}
                    </span>
                    {f.rotulo.split(" · ").slice(1).join(" · ")}
                  </span>
                  {invertida && (
                    <span
                      aria-hidden
                      className="h-px w-8 shrink-0 bg-[#b47f1a]"
                    />
                  )}
                  {ehProximo && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] md:hidden tracking-[0.15em] ${
                        proximo?.agora
                          ? "bg-red-600 text-white"
                          : "bg-[#e3b23c] text-[#541a15]"
                      }`}
                    >
                      {proximo?.agora ? "Ao vivo" : "Próximo"}
                    </span>
                  )}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.4rem,2.7vw,2rem)] leading-[1.02] font-semibold tracking-tight uppercase">
                  {/* a primeira faixa em duas linhas; da segunda em diante, numa linha só */}
                  {f.titulo[0]}
                  {primeira ? <br /> : " "}
                  {f.titulo[1]}
                </h3>
                <ul className="mt-4 space-y-0.5 text-sm opacity-80">
                  {doDia.map((c) => (
                    <li key={c.inicio}>
                      <span className="font-numero font-semibold">
                        {hora(c.inicio)} às {hora(c.fim)}
                      </span>{" "}
                      · {c.nome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}

      {/* faixa final: frase centralizada e a Santa Ceia */}
      <div className="bg-gradient-to-r from-[#eadcc0] to-[#e6cf9f] px-6 py-14 text-center text-[#541a15] md:py-16">
        <p className="font-display text-[clamp(1.5rem,3.5vw,2.5rem)] font-semibold tracking-[0.12em] uppercase">
          Venha como você está.
        </p>
        <p className="mx-auto mt-3 flex w-fit items-center gap-3 text-[11px] font-semibold tracking-[0.25em] text-[#b47f1a] uppercase">
          <span className="h-px w-8 bg-[#b47f1a]/60" />
          {SANTA_CEIA.nome} · {SANTA_CEIA.quando}, {hora(SANTA_CEIA.inicio)}
          <span className="h-px w-8 bg-[#b47f1a]/60" />
        </p>
      </div>
    </section>
  );
}
