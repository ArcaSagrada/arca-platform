import Image from "next/image";
import type { CSSProperties } from "react";
import { igreja } from "@arca/shared";
import { EMBLEMA_SVG } from "@/lib/arca-svg";
import {
  DescricaoCultoAnimada,
  TituloDeslocadoNoCulto,
  TituloQueDesce,
} from "./descricao-culto";
import { BarraTopo } from "./barra-topo";
import { SecaoVersiculo } from "./secao-versiculo";
import { MenuLateral } from "./menu-lateral";
import { RadioFlutuante } from "./radio-flutuante";
import { Rodape } from "./rodape";
import { SecaoCultos } from "./secao-cultos";
import { SecaoEnsino } from "./secao-ensino";
import { SecaoMinisterios } from "./secao-ministerios";
import { SecaoOfertas } from "./secao-ofertas";
import { SecaoFaixas } from "./secao-faixas";
import { BotoesDaTransmissao } from "./transmissao";
import {
  BarraDoCulto,
  BotaoDoCarrossel,
  ConteudoForaDoCulto,
  FraseDaCeia,
  FundoCulto,
  FundoForaDoCulto,
  ProximoCulto,
  SoNoCulto,
} from "./proximo-culto";

const menu = [
  { href: "#inicio", rotulo: "Início" },
  { href: "#visitar", rotulo: "Visitar" },
  { href: "#ministerios", rotulo: "Ministérios" },
  { href: "#ensino", rotulo: "Ensino" },
  { href: "#ofertas", rotulo: "Ofertar" },
];

/** `aviso`: faixa fina no alto, só nas prévias para aprovação; a página inteira desce a altura dela. */
export function PaginaDoSite({ aviso }: { aviso?: string }) {
  return (
    <div
      className="min-h-dvh bg-[#2b0c0a] pt-(--aviso,0px) text-arca-creme"
      style={aviso ? ({ "--aviso": "1.75rem" } as CSSProperties) : undefined}
    >
      {aviso && (
        <p className="fixed inset-x-0 top-0 z-30 flex h-7 items-center justify-center bg-arca-mostarda px-3 text-center text-[11px] leading-none font-semibold tracking-wide text-[#2b0c0a] md:text-xs">
          {aviso}
        </p>
      )}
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

          <MenuLateral itens={menu} />
        </div>
      </BarraTopo>

      <main>
        {/* No celular e no tablet, a foto e a faixa do versículo cabem juntas na tela: a faixa guarda a altura dela e a foto
            encolhe só o que faltar; se já couberem, nada muda (pedido do dono em 24/12/2026). No computador, como antes. */}
        <div className="flex max-h-[max(100svh-var(--aviso,0px),32rem)] flex-col md:pointer-fine:block md:pointer-fine:max-h-none">
          {/* ======================= ABERTURA ======================= */}
          <section
            id="inicio"
            className="relative isolate touch-pan-y touch-pinch-zoom overflow-hidden md:pointer-fine:max-h-[max(100svh-var(--aviso,0px),32rem)] px-5 pt-12 pb-28 text-center md:pt-16 md:pb-24"
          >
            <div
              aria-hidden
              className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_25%,#7c2a22_0%,#541a15_35%,#3a110e_65%,#2b0c0a_100%)]"
            />
            <FundoForaDoCulto />
            <FundoCulto />
            <FraseDaCeia />
            {/* Na hora do culto, o título fica no topo da seção */}
            {/* Título: desce do alto quando a frase do culto termina de se montar no canto */}
            <TituloQueDesce className="absolute inset-x-0 top-[4.25rem] z-10 px-5 md:top-[4.5rem]">
              {/* sombra leve: o título continua legível sobre as fotos claras do carrossel */}
              <TituloDeslocadoNoCulto>
                <p className="font-display leading-tight font-bold [text-shadow:0_1px_3px_rgba(43,12,10,0.7),0_2px_16px_rgba(43,12,10,0.75)]">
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
            <BotaoDoCarrossel />
            {/* o pé da foto termina no vinho da faixa do versículo, para as duas se unirem sem corte */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#6e211c] to-transparent md:h-28"
            />
            {/* Controle da rádio no canto inferior direito da abertura */}
            <RadioFlutuante />
            {/* Descrição do culto: entra grande no alto à esquerda e depois vai para cima da rádio */}
            <DescricaoCultoAnimada />
          </section>

          {/* ======================= VERSÍCULO DA FOTO ======================= */}
          <SecaoVersiculo />
        </div>

        {/* ======================= CULTOS (QUERO VISITAR) ======================= */}
        <SecaoCultos faixas={<SecaoFaixas />} />

        {/* ======================= MINISTÉRIOS ======================= */}
        <SecaoMinisterios />

        {/* ======================= MINISTÉRIOS DE ENSINO ======================= */}
        <SecaoEnsino />

        {/* ======================= DÍZIMOS E OFERTAS (PIX) ======================= */}
        <SecaoOfertas />
      </main>

      <Rodape menu={menu} />
    </div>
  );
}
