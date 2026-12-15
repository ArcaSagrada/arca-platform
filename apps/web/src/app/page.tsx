import type { CSSProperties, ReactNode } from "react";
import { igreja } from "@arca/shared";
import { EMBLEMA_SVG } from "@/lib/arca-svg";

/* ------------------------------------------------------------------ */
/* Dados decorativos determinísticos (sem Math.random na renderização) */
/* ------------------------------------------------------------------ */

const particulas = Array.from({ length: 26 }, (_, i) => ({
  esquerda: (i * 37) % 100,
  tamanho: 2 + ((i * 7) % 3),
  duracao: 12 + ((i * 5) % 12),
  atraso: -((i * 13) % 22),
}));

const estrelas = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 53 + 7) % 100,
  y: (i * 29 + 3) % 100,
  atraso: (i * 0.37) % 4,
}));

const novidades: { titulo: string; texto: string; icone: ReactNode }[] = [
  {
    titulo: "Cultos e agenda",
    texto: "Dias e horários dos cultos e os próximos eventos da igreja.",
    icone: (
      <path d="M8 3v3M16 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    ),
  },
  {
    titulo: "Ministérios",
    texto: "Conheça cada ministério e descubra onde servir com seus dons.",
    icone: (
      <path d="M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10 9v-1a4 4 0 0 0-3-3.87M15 4.13a3 3 0 0 1 0 5.74" />
    ),
  },
  {
    titulo: "Cultos ao vivo",
    texto: "Assista aos cultos ao vivo e reveja as mensagens quando quiser.",
    icone: <path d="M4 6h16v12H4zM10 9.5v5l4.5-2.5z" />,
  },
];

function atraso(segundos: number): CSSProperties {
  return { animationDelay: `${segundos}s` };
}

export default function EmConstrucao() {
  return (
    <main className="movimento relative isolate min-h-dvh overflow-hidden bg-[#170605] text-arca-creme">
      {/* ======================= FUNDO (cores da fachada: vinho, mostarda e creme) ======================= */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_28%,#5e1c17_0%,#3a100d_30%,#220807_60%,#170605_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-20 h-1/3 bg-[linear-gradient(to_top,rgba(227,178,60,0.07),transparent)]"
      />
      {estrelas.map((e, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute -z-10 size-[2px] animate-cintilar rounded-full bg-[#fff0c2]"
          style={{ left: `${e.x}%`, top: `${e.y}%`, ...atraso(e.atraso) }}
        />
      ))}
      {particulas.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute bottom-0 -z-10 animate-subir rounded-full bg-[#f3d27e] shadow-[0_0_8px_2px_rgba(227,178,60,0.55)]"
          style={{
            left: `${p.esquerda}%`,
            width: p.tamanho,
            height: p.tamanho,
            animationDuration: `${p.duracao}s`,
            animationDelay: `${p.atraso}s`,
          }}
        />
      ))}

      {/* ======================= CONTEÚDO: emblema em cima, texto embaixo ======================= */}
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col items-center justify-center gap-14 px-6 py-12 text-center lg:gap-[3.5vh] lg:py-[3vh] [@media(min-width:64rem)_and_(max-height:820px)]:gap-[2.5vh]">
        {/* ======== BLOCO 1: emblema e nome ======== */}
        <header className="flex w-full flex-col items-center">
          {/* ---------- Emblema ---------- */}
          <div className="relative flex aspect-square w-[min(80vw,22rem)] shrink-0 animate-surgir items-center justify-center lg:w-[min(26vh,20rem)] [@media(min-width:64rem)_and_(max-height:820px)]:w-[20vh]">
            {/* raios de glória */}
            <div
              aria-hidden
              className="raios-gloria absolute top-1/2 left-1/2 -z-10 size-[160%] animate-girar"
              style={{ transform: "translate(-50%, -50%)" }}
            />
            {/* halo */}
            <div
              aria-hidden
              className="absolute inset-[-8%] -z-10 animate-brilho rounded-full bg-[radial-gradient(circle,rgba(243,210,126,0.32)_0%,rgba(227,178,60,0.12)_45%,transparent_70%)] blur-2xl"
            />
            {/* anel pontilhado */}
            <div
              aria-hidden
              className="absolute inset-[-4%] rounded-full border border-dashed border-arca-mostarda/30"
            />
            <div
              role="img"
              aria-label={`Emblema da ${igreja.denominacao} Arca Sagrada`}
              className="relative size-full animate-flutuar drop-shadow-[0_20px_50px_rgba(0,0,0,0.55)] [&>svg]:size-full"
              dangerouslySetInnerHTML={{ __html: EMBLEMA_SVG }}
            />
          </div>

          {/* ---------- Nome ---------- */}
          <div className="mt-8 flex w-full flex-col items-center lg:mt-5">
            <div
              className="inline-flex animate-surgir items-center gap-3 rounded-full border border-arca-mostarda/40 bg-arca-mostarda/10 px-5 py-2 font-display text-xs font-bold tracking-[0.25em] text-[#f3d27e] uppercase"
              style={atraso(0.2)}
            >
              <span className="size-2 animate-pulsar rounded-full bg-arca-mostarda" />
              Site em construção
            </div>

            <h1
              className="mt-5 animate-surgir font-display leading-[1.1] font-bold"
              style={atraso(0.35)}
            >
              <span className="block text-sm font-medium tracking-[0.25em] text-arca-creme/70 uppercase md:text-base">
                {igreja.denominacao}
              </span>
              <span className="texto-ouro mt-1 block animate-reluzir text-5xl md:text-6xl">
                Arca Sagrada
              </span>
            </h1>

            <p
              className="mt-3 animate-surgir font-serif text-xl text-arca-creme italic md:text-2xl"
              style={atraso(0.5)}
            >
              {igreja.slogan}
            </p>
          </div>
        </header>

        {/* ======== BLOCO 2: mensagem ======== */}
        <section
          className="w-full max-w-3xl animate-surgir"
          style={atraso(0.6)}
        >
          <p className="font-elegante text-[1.6rem] leading-snug font-medium text-arca-creme/90 md:text-[1.8rem] [@media(min-width:64rem)_and_(max-height:820px)]:text-[1.55rem]">
            Estamos preparando, com muito carinho, um novo espaço para você
            acompanhar a vida da nossa igreja.
          </p>
          <p className="texto-ouro mt-1 font-elegante text-[1.6rem] font-semibold italic md:text-[1.8rem] [@media(min-width:64rem)_and_(max-height:820px)]:text-[1.55rem]">
            Em breve, tudo por aqui.
          </p>
        </section>

        {/* ======== BLOCO 3: novidades e versículo ======== */}
        <section className="flex w-full flex-col items-center">
          {/* Novidades */}
          <ul
            className="grid w-full max-w-md animate-surgir grid-cols-1 gap-4 sm:max-w-6xl sm:grid-cols-3"
            style={atraso(0.75)}
          >
            {novidades.map((n) => (
              <li
                key={n.titulo}
                className="flex items-start gap-3 rounded-2xl border border-arca-mostarda/20 bg-[#7a2420]/25 p-4 text-left backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-arca-mostarda/60 hover:bg-[#7a2420]/45"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#fff0c2] via-[#e3b23c] to-[#a06f14] text-[#3a100d] shadow-md shadow-black/30">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {n.icone}
                  </svg>
                </span>
                <span>
                  <span className="block text-sm font-semibold text-arca-creme">
                    {n.titulo}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-arca-creme/70">
                    {n.texto}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          {/* Versículo */}
          <figure
            className="mt-6 w-full max-w-2xl animate-surgir lg:mt-[2.5vh] xl:max-w-5xl"
            style={atraso(0.9)}
          >
            <div
              aria-hidden
              className="mx-auto mb-3 flex items-center justify-center gap-3 text-arca-mostarda"
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-arca-mostarda/70" />
              <span className="size-1.5 rotate-45 bg-arca-mostarda" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-arca-mostarda/70" />
            </div>
            <blockquote className="font-serif text-base leading-relaxed text-arca-creme/85 italic md:text-lg">
              “{igreja.versiculo.texto}”
            </blockquote>
            <figcaption className="mt-2 font-display text-xs font-bold tracking-[0.25em] text-arca-mostarda uppercase">
              {igreja.versiculo.referencia}
            </figcaption>
          </figure>
        </section>
      </div>
    </main>
  );
}
