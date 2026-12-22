import type { Metadata } from "next";
import Image from "next/image";
import { igreja } from "@arca/shared";
import { EMBLEMA_SVG } from "@/lib/arca-svg";
import { endereco } from "./dados";
import {
  DescricaoCultoAnimada,
  TituloDeslocadoNoCulto,
  TituloQueDesce,
} from "./descricao-culto";
import { BarraTopo } from "./barra-topo";
import { RadioFlutuante } from "./radio-flutuante";
import { SecaoCultos } from "./secao-cultos";
import { SecaoEnsino } from "./secao-ensino";
import { SecaoMinisterios } from "./secao-ministerios";
import { SecaoOfertas } from "./secao-ofertas";
import { SecaoFaixas } from "./secao-faixas";
import { BotoesDaTransmissao } from "./transmissao";
import {
  BarraDoCulto,
  ConteudoForaDoCulto,
  FundoCulto,
  FundoForaDoCulto,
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
  { href: "#ministerios", rotulo: "Ministérios" },
  { href: "#ensino", rotulo: "Ensino" },
  { href: "#ofertas", rotulo: "Ofertar" },
];

export default function Rascunho() {
  return (
    <div className="min-h-dvh bg-[#2b0c0a] text-arca-creme">
      {/* ======================= TOPO ======================= */}
      {/* Barra do topo com o efeito do Orai por Nós (vidro sobre a foto, mais escuro ao rolar) */}
      <BarraTopo>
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
            {/* Nome em três linhas: Igreja / Arca Sagrada / Diadema */}
            <span className="flex flex-col items-center leading-none">
              <span className="text-[8px] font-semibold tracking-[0.35em] text-arca-creme/75 uppercase">
                Igreja
              </span>
              <span className="mt-0.5 font-display text-sm font-bold tracking-wider text-arca-mostarda">
                Arca Sagrada
              </span>
              <span className="mt-0.5 -mr-[0.35em] self-end text-[6.5px] font-semibold tracking-[0.35em] text-arca-creme/75 uppercase">
                Diadema
              </span>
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
      </BarraTopo>

      <main>
        {/* ======================= ABERTURA ======================= */}
        <section
          id="inicio"
          className="relative isolate max-h-[max(100svh,32rem)] overflow-hidden px-5 pt-12 pb-28 text-center md:pt-16 md:pb-24"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_25%,#7c2a22_0%,#541a15_35%,#3a110e_65%,#2b0c0a_100%)]"
          />
          <FundoForaDoCulto />
          <FundoCulto />
          {/* Na hora do culto, o título fica no topo da seção */}
          {/* Título: desce do alto quando a frase do culto termina de se montar no canto */}
          <TituloQueDesce className="absolute inset-x-0 top-[4.25rem] z-10 px-5 md:top-[4.5rem]">
            <TituloDeslocadoNoCulto>
              <p className="font-display leading-tight font-bold">
                <span className="block text-xs font-medium tracking-[0.2em] text-arca-creme/70 uppercase md:text-sm">
                  Igreja Evangélica Movimento Pentecostal
                </span>
                <span className="texto-ouro mt-1 block text-4xl md:text-6xl">
                  Arca Sagrada
                </span>
              </p>
            </TituloDeslocadoNoCulto>
            <SoNoCulto className="translate-x-5 md:translate-x-32">
              {/* Selo de "ao vivo": bolinha vermelha pulsando, como sinal de gravação */}
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-black/45 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-arca-creme uppercase backdrop-blur-sm md:text-sm">
                <span className="relative flex size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-red-600 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
                </span>
                Culto ao vivo
              </p>
              <BarraDoCulto />
              {/* "Ativar som" e os botões para assistir no YouTube e no Facebook (só com os links em dados.ts) */}
              <BotoesDaTransmissao />
            </SoNoCulto>
          </TituloQueDesce>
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
          </ConteudoForaDoCulto>
          {/* Controle da rádio no canto inferior direito da abertura */}
          <RadioFlutuante />
          {/* Descrição do culto: entra grande no alto à esquerda e depois vai para cima da rádio */}
          <DescricaoCultoAnimada />
        </section>

        {/* ======================= CULTOS (QUERO VISITAR) ======================= */}
        <SecaoCultos faixas={<SecaoFaixas />} />

        {/* ======================= MINISTÉRIOS ======================= */}
        <SecaoMinisterios />

        {/* ======================= MINISTÉRIOS DE ENSINO ======================= */}
        <SecaoEnsino />

        {/* ======================= DÍZIMOS E OFERTAS (PIX) ======================= */}
        <SecaoOfertas />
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
