import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { igreja } from "@arca/shared";
import { EMBLEMA_SVG } from "@/lib/arca-svg";
import {
  cultos,
  DIAS,
  endereco,
  hora,
  MAPA_URL,
  ministerios,
  RADIO_URL,
  SANTA_CEIA,
  WHATSAPP_URL,
} from "./dados";
import { RadioFlutuante } from "./radio-flutuante";
import {
  BarraDoCulto,
  ConteudoForaDoCulto,
  FundoCulto,
  ProximoCulto,
  SoNoCulto,
} from "./proximo-culto";

/** Rascunho do site completo: só para ver no computador; fora das buscas. */
export const metadata: Metadata = {
  title: "Rascunho",
  robots: { index: false, follow: false },
};

const NOME_COMPLETO = "Igreja Evangélica Movimento Pentecostal Arca Sagrada";

const menu = [
  { href: "#visitar", rotulo: "Visitar" },
  { href: "#assistir", rotulo: "Assistir e ouvir" },
  { href: "#contribua", rotulo: "Contribua" },
  { href: "#ministerios", rotulo: "Ministérios" },
  { href: "#contato", rotulo: "Contato" },
];

/** Ordem de exibição: domingo por último, como na semana da igreja (terça a domingo). */
const ordemDias = [2, 3, 4, 5, 6, 0, 1];
const diasComCulto = ordemDias.filter((d) => cultos.some((c) => c.dia === d));

function IconeWhatsApp({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.96 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.24.56.79 1.93.86 2.07.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.65-.17 1.33Z" />
    </svg>
  );
}

function Secao({
  id,
  titulo,
  subtitulo,
  children,
  clara = false,
}: {
  id: string;
  titulo: string;
  subtitulo?: string;
  children: ReactNode;
  clara?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-5 py-14 md:py-20 ${clara ? "bg-arca-creme text-[#541a15]" : "text-arca-creme"}`}
    >
      <div className="mx-auto max-w-5xl">
        <h2
          className={`text-center font-display text-2xl font-bold tracking-wide md:text-3xl ${clara ? "text-[#95352c]" : "texto-ouro"}`}
        >
          {titulo}
        </h2>
        {subtitulo && (
          <p
            className={`mx-auto mt-2 max-w-xl text-center font-elegante text-xl ${clara ? "text-[#7c2a22]/80" : "text-arca-creme/80"}`}
          >
            {subtitulo}
          </p>
        )}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

const botaoOuro =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#fff0c2] via-[#e3b23c] to-[#b47f1a] px-6 py-3 font-semibold text-[#541a15] shadow-lg shadow-black/30 transition hover:brightness-110";
const botaoContorno =
  "inline-flex items-center justify-center gap-2 rounded-full border border-arca-mostarda/60 px-6 py-3 font-semibold text-arca-creme transition hover:bg-arca-mostarda/15";

export default function Rascunho() {
  return (
    <div className="min-h-dvh bg-[#2b0c0a] text-arca-creme">
      {/* ======================= TOPO ======================= */}
      <header className="sticky top-0 z-30 border-b border-arca-mostarda/20 bg-[#2b0c0a]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <a href="#inicio" className="flex items-center gap-2">
            {/* Logotipo: só a Arca (o brasão fica na abertura) */}
            <Image
              src="/arca-simbolo.svg"
              alt=""
              width={56}
              height={56}
              unoptimized
              className="-my-2 size-14 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
            />
            <span className="font-display text-sm font-bold tracking-wider text-arca-mostarda">
              Arca Sagrada
            </span>
          </a>

          <nav aria-label="Menu" className="hidden md:block">
            <ul className="flex gap-6 text-sm text-arca-creme/85">
              {menu.map((m) => (
                <li key={m.href}>
                  <a
                    href={m.href}
                    className="transition hover:text-arca-mostarda"
                  >
                    {m.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Menu compacto no celular (sem JavaScript) */}
          <details className="group relative md:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-arca-mostarda/40 px-4 py-2 text-sm [&::-webkit-details-marker]:hidden">
              Menu
              <svg
                viewBox="0 0 24 24"
                className="size-4 transition group-open:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <ul className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-arca-mostarda/30 bg-[#3a110e] py-2 shadow-xl shadow-black/50">
              {menu.map((m) => (
                <li key={m.href}>
                  <a
                    href={m.href}
                    className="block px-4 py-2.5 text-sm hover:bg-[#95352c]/50"
                  >
                    {m.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </header>

      <main>
        {/* ======================= ABERTURA ======================= */}
        <section
          id="inicio"
          className="relative isolate overflow-hidden px-5 pt-12 pb-28 text-center md:pt-16 md:pb-24"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_25%,#7c2a22_0%,#541a15_35%,#3a110e_65%,#2b0c0a_100%)]"
          />
          <FundoCulto />
          {/* Na hora do culto, o título fica no topo da seção */}
          <SoNoCulto className="absolute inset-x-0 top-8 translate-x-5 px-5 md:top-12 md:translate-x-32">
            <p className="font-display leading-tight font-bold">
              <span className="block text-xs font-medium tracking-[0.2em] text-arca-creme/70 uppercase md:text-sm">
                Igreja Evangélica Movimento Pentecostal
              </span>
              <span className="texto-ouro mt-1 block text-4xl md:text-6xl">
                Arca Sagrada
              </span>
            </p>
            {/* Selo de "ao vivo": bolinha vermelha pulsando, como sinal de gravação */}
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-black/45 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-arca-creme uppercase backdrop-blur-sm md:text-sm">
              <span className="relative flex size-3">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex size-3 rounded-full bg-red-600 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
              </span>
              Culto ao vivo
            </p>
            <BarraDoCulto />
          </SoNoCulto>
          <ConteudoForaDoCulto>
            <div
              role="img"
              aria-label="Emblema da Arca Sagrada"
              className="mx-auto w-[min(60vw,14rem)] drop-shadow-[0_16px_40px_rgba(0,0,0,0.55)] [&>svg]:h-auto [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: EMBLEMA_SVG }}
            />
            <h1 className="mt-6 font-display leading-tight font-bold">
              <span className="block text-xs font-medium tracking-[0.2em] text-arca-creme/70 uppercase md:text-sm">
                Igreja Evangélica Movimento Pentecostal
              </span>
              <span className="texto-ouro mt-1 block text-4xl md:text-6xl">
                Arca Sagrada
              </span>
            </h1>
            <p className="mt-2 font-elegante text-xl text-arca-creme/90 italic md:text-2xl">
              {igreja.slogan}
            </p>

            <div className="mt-8">
              <ProximoCulto />
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#visitar" className={botaoOuro}>
                Quero visitar
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={botaoContorno}
              >
                <IconeWhatsApp className="size-5" />
                Falar no WhatsApp
              </a>
            </div>
          </ConteudoForaDoCulto>
          {/* Controle da rádio no canto inferior direito da abertura */}
          <RadioFlutuante />
        </section>

        {/* ======================= QUERO VISITAR ======================= */}
        <Secao
          id="visitar"
          titulo="Quero visitar"
          subtitulo="Você é muito bem-vindo. Veja onde estamos e os horários dos cultos."
          clara
        >
          <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
            <div className="rounded-2xl bg-white/60 p-6 shadow-sm">
              <h3 className="font-display text-sm font-bold tracking-widest text-[#95352c] uppercase">
                Endereço
              </h3>
              <p className="mt-3 text-lg font-semibold">{endereco.linha1}</p>
              <p className="text-[#7c2a22]/80">{endereco.linha2}</p>
              <a
                href={MAPA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#95352c] px-5 py-2.5 text-sm font-semibold text-arca-creme transition hover:bg-[#7c2a22]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                Como chegar
              </a>
            </div>

            <div className="rounded-2xl bg-white/60 p-6 shadow-sm">
              <h3 className="font-display text-sm font-bold tracking-widest text-[#95352c] uppercase">
                Cultos
              </h3>
              <dl className="mt-3 divide-y divide-[#95352c]/15">
                {diasComCulto.map((d) => (
                  <div key={d} className="grid grid-cols-[6rem_1fr] gap-3 py-3">
                    <dt className="font-semibold text-[#95352c]">{DIAS[d]}</dt>
                    <dd className="space-y-1.5">
                      {cultos
                        .filter((c) => c.dia === d)
                        .map((c) => (
                          <p key={c.inicio}>
                            <span className="font-semibold">
                              {hora(c.inicio)} às {hora(c.fim)}
                            </span>{" "}
                            · {c.nome}
                            {c.detalhe && (
                              <span className="block text-sm text-[#7c2a22]/70">
                                {c.detalhe}
                              </span>
                            )}
                          </p>
                        ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 rounded-xl bg-arca-mostarda/25 px-4 py-3 text-sm">
                <span className="font-semibold">{SANTA_CEIA.nome}:</span>{" "}
                {SANTA_CEIA.quando}, das {hora(SANTA_CEIA.inicio)} às{" "}
                {hora(SANTA_CEIA.fim)}.
              </p>
            </div>
          </div>
        </Secao>

        {/* ======================= ASSISTIR E OUVIR ======================= */}
        <Secao
          id="assistir"
          titulo="Assistir e ouvir"
          subtitulo="Acompanhe a igreja de onde você estiver."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col items-center rounded-2xl border border-arca-mostarda/25 bg-[#95352c]/25 p-6 text-center">
              <svg
                viewBox="0 0 24 24"
                className="size-10 text-arca-mostarda"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden
              >
                <path d="M4 10h16v10H4zM8 10l9-6M8 15h.01M12 13h4M12 17h4" />
              </svg>
              <h3 className="mt-3 font-elegante text-2xl font-semibold">
                Rádio da igreja
              </h3>
              <p className="mt-1 text-sm text-arca-creme/75">
                Louvores e programação ao vivo.
              </p>
              <a
                href={RADIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${botaoOuro} mt-5`}
              >
                Ouvir a rádio
              </a>
            </div>
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-arca-mostarda/30 p-6 text-center">
              <svg
                viewBox="0 0 24 24"
                className="size-10 text-arca-mostarda/70"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden
              >
                <path d="M4 6h16v12H4zM10 9.5v5l4.5-2.5z" />
              </svg>
              <h3 className="mt-3 font-elegante text-2xl font-semibold">
                Culto ao vivo no YouTube
              </h3>
              <p className="mt-1 text-sm text-arca-creme/75">Em breve.</p>
            </div>
          </div>
        </Secao>

        {/* ======================= CONTRIBUA ======================= */}
        <Secao id="contribua" titulo="Contribua" clara>
          <div className="mx-auto max-w-md rounded-2xl bg-white/60 p-6 text-center shadow-sm">
            <p className="font-elegante text-2xl font-semibold text-[#95352c]">
              PIX em breve
            </p>
            <p className="mt-2 text-sm text-[#7c2a22]/80">
              Logo você poderá contribuir com dízimos e ofertas por aqui.
            </p>
          </div>
        </Secao>

        {/* ======================= MINISTÉRIOS ======================= */}
        <Secao id="ministerios" titulo="Ministérios">
          <p className="mx-auto mb-6 w-fit rounded-full border border-arca-mostarda/50 bg-arca-mostarda/15 px-4 py-1 text-xs font-semibold tracking-wider text-arca-mostarda uppercase">
            Provisório: exemplos
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ministerios.map((m) => (
              <li
                key={m.nome}
                className="rounded-2xl border border-arca-mostarda/20 bg-[#95352c]/25 p-5"
              >
                <h3 className="font-elegante text-xl font-semibold">
                  {m.nome}
                </h3>
                <p className="mt-1 text-sm text-arca-creme/75">{m.texto}</p>
              </li>
            ))}
          </ul>
        </Secao>

        {/* ======================= CONTATO ======================= */}
        <Secao id="contato" titulo="Contato" clara>
          <div className="flex flex-col items-center text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1f8f4e] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#187340]"
            >
              <IconeWhatsApp className="size-5" />
              Falar no WhatsApp
            </a>

            <figure className="mt-10 max-w-2xl">
              <blockquote className="font-serif text-lg leading-relaxed text-[#541a15] italic">
                “{igreja.versiculo.texto}”
              </blockquote>
              <figcaption className="mt-2 font-display text-xs font-bold tracking-[0.25em] text-[#95352c] uppercase">
                {igreja.versiculo.referencia}
              </figcaption>
            </figure>
          </div>
        </Secao>
      </main>

      <footer className="border-t border-arca-mostarda/20 px-5 py-8 text-center text-xs text-arca-creme/60">
        <p>{NOME_COMPLETO}</p>
        <p className="mt-1">
          {endereco.linha1} · {endereco.linha2}
        </p>
      </footer>
    </div>
  );
}
