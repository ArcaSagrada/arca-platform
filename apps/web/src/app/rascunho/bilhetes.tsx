import type { ReactNode } from "react";
import { Caveat } from "next/font/google";
import Image from "next/image";
import { EMAIL, endereco, MAPA_URL, WHATSAPP_URL } from "./dados";

/**
 * Contatos do rodapé como papéis sobre a mesma mesa das fotos (pedido do dono em 26/12/2026): um bilhete pautado para o
 * WhatsApp, um envelope de carta para o e-mail e um pedaço de mapa para o endereço. O papel inteiro é de tocar.
 * Bilhete e envelope ficam lado a lado sempre que há largura para os dois (pedido do dono); no celular, um embaixo do outro.
 * O mapa é ilustração, não mostra as ruas de verdade; o toque abre o mapa certo.
 */
const caveat = Caveat({ subsets: ["latin"], weight: ["700"] });

/** "https://wa.me/55DDNNNNNNNNN" vira "(DD) NNNNN-NNNN", para o número ficar num lugar só (dados.ts). */
const numeroWhatsApp = WHATSAPP_URL.replace(
  /^.*\/55(\d{2})(\d{5})(\d{4})$/,
  "($1) $2-$3",
);

const PAPEL =
  "group relative flex h-full min-h-28 text-[#541a15] shadow-[0_14px_28px_-12px_rgba(84,26,21,0.55)] transition duration-300 hover:-translate-y-1 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8431f] active:scale-[0.98]";

/** Letra de mão, com a seta que anda ao passar o mouse. */
function Escrito({ children }: { children: ReactNode }) {
  return (
    <span
      className={`${caveat.className} flex items-center gap-2 text-[1.75rem] leading-none whitespace-nowrap @min-[27rem]:text-2xl @min-[32rem]:text-[1.75rem] text-[#8f2f1f]`}
    >
      {children}
      <svg
        viewBox="0 0 24 24"
        className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M3 12.5c5-1 11-1 17-.5m-6-6 6 6-5.5 6" />
      </svg>
    </span>
  );
}

function Fita({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 h-6 w-20 bg-[#e3b85c]/60 shadow-[0_1px_3px_rgba(84,26,21,0.25)] ${className}`}
    />
  );
}

function Bilhete() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${PAPEL} -rotate-[1.5deg] items-center gap-4 rounded-sm bg-[#fffdf4] bg-[linear-gradient(to_right,transparent_1.1rem,rgba(200,80,60,0.45)_1.1rem,rgba(200,80,60,0.45)_calc(1.1rem+1.5px),transparent_calc(1.1rem+1.5px)),repeating-linear-gradient(to_bottom,transparent_0,transparent_1.55rem,rgba(110,130,160,0.3)_1.55rem,rgba(110,130,160,0.3)_calc(1.55rem+1.5px))] py-5 pr-4 pl-8`}
    >
      <Fita className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      <span>
        <span className="@min-[27rem]:@max-[32rem]:[&_svg]:hidden">
          <Escrito>Falar no WhatsApp</Escrito>
        </span>
        <span className="mt-2 flex items-center gap-2 text-base font-semibold">
          <svg
            viewBox="0 0 24 24"
            className="size-5 shrink-0 text-[#a8431f]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M3.5 20.5 5 16.2a8.5 8.5 0 1 1 3.2 3.1Z" />
            <path d="M9 8.8c0 3.4 2.8 6.2 6.2 6.2l.8-1.7-2-1-1 .9a4.6 4.6 0 0 1-2.2-2.2l.9-1-1-2Z" />
          </svg>
          {numeroWhatsApp}
        </span>
      </span>
    </a>
  );
}

function Envelope() {
  return (
    <a
      href={`mailto:${EMAIL}`}
      className={`${PAPEL} rotate-[1.2deg] rounded-md bg-[repeating-linear-gradient(-45deg,#a83a2c_0,#a83a2c_12px,#fff6e4_12px,#fff6e4_22px,#d79a3a_22px,#d79a3a_34px,#fff6e4_34px,#fff6e4_44px)] p-[7px]`}
    >
      <span className="relative flex w-full items-end rounded-[3px] bg-[linear-gradient(170deg,#fffaf0,#f7e6c4)] p-4 @min-[27rem]:px-3 @min-[32rem]:px-4">
        <span className="@min-[27rem]:[&_svg]:hidden">
          <Escrito>Enviar um e-mail</Escrito>
          <span className="mt-2 block text-[0.9rem] font-semibold">
            {EMAIL}
          </span>
        </span>
        {/* selo do correio com a Arca */}
        <span
          aria-hidden
          className="absolute top-2 right-2 grid h-12 w-11 rotate-3 @min-[27rem]:top-1 @min-[27rem]:right-1 @min-[27rem]:h-10 @min-[27rem]:w-9 place-items-center border-2 border-dotted border-[#fffaf0] bg-[#7c2a22] shadow-[0_1px_3px_rgba(84,26,21,0.4)]"
        >
          <Image
            src="/arca-simbolo.svg"
            alt=""
            width={40}
            height={40}
            unoptimized
            className="size-9 @min-[27rem]:size-7"
          />
        </span>
      </span>
    </a>
  );
}

function Mapa() {
  return (
    <a
      href={MAPA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${PAPEL} -rotate-[0.6deg] items-center overflow-clip rounded-sm bg-[#f0dfb8] py-5 pr-4 pl-5`}
    >
      <svg
        viewBox="0 0 520 130"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 size-full"
        fill="none"
        aria-hidden
      >
        <path d="M330-5h70l-14 52h-68ZM452 74h80v62h-92Z" fill="#cdd3a0" />
        <path
          d="M300-10 268 140M412-10 372 140M505-10 432 140M180 34l350 26M170 92l360 22"
          stroke="#fffaf0"
          strokeWidth="9"
        />
        <path
          d="M285 99 383 106 400 50 452 54"
          stroke="#a8431f"
          strokeWidth="3.5"
          strokeDasharray="2 8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="285" cy="99" r="5" fill="#a8431f" />
        <path
          d="M452 56s16-15 16-28a16 16 0 1 0-32 0c0 13 16 28 16 28Z"
          fill="#a83a2c"
        />
        <circle cx="452" cy="28" r="6" fill="#fff6e4" />
      </svg>
      {/* clareia o lado do texto e marca as dobras do papel */}
      <span
        aria-hidden
        className="absolute inset-0 [--claro:66%] @min-[27rem]:[--claro:50%] bg-[linear-gradient(to_right,#f7ebce_0%,rgba(247,235,206,0.95)_var(--claro),rgba(247,235,206,0)_calc(var(--claro)+22%)),linear-gradient(to_right,transparent_33%,rgba(84,26,21,0.12)_33.3%,transparent_34.5%,transparent_66%,rgba(84,26,21,0.12)_66.3%,transparent_67.5%)]"
      />
      <span className="relative">
        <Escrito>Como chegar</Escrito>
        <span className="mt-2 block text-sm leading-snug font-semibold whitespace-nowrap">
          <span className="block">{endereco.linha1}</span>
          <span className="block">{endereco.linha2}</span>
        </span>
      </span>
    </a>
  );
}

export function Bilhetes({ className = "" }: { className?: string }) {
  return (
    <div className={`@container ${className}`}>
      <ul className="grid gap-5 @min-[27rem]:grid-cols-2 @min-[27rem]:gap-x-4">
        <li>
          <Bilhete />
        </li>
        <li>
          <Envelope />
        </li>
        <li className="@min-[27rem]:col-span-2">
          <Mapa />
        </li>
      </ul>
    </div>
  );
}
