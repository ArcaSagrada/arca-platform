"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { transmissao } from "./dados";

/** Avisos trocados entre o vídeo do culto e a rádio, para os dois não tocarem som ao mesmo tempo. */
export const AVISO_VIDEO_COM_SOM = "arca:video-com-som";
export const AVISO_RADIO_LIGOU = "arca:radio-ligou";

const canal = transmissao.youtubeCanalId.trim();
const pagina = transmissao.facebookPagina.trim().replace(/\/+$/, "");

/** Há transmissão pelo YouTube (ID do canal preenchido em dados.ts)? */
export const temVideoDoCulto = canal !== "";

/** Vídeo ao vivo do canal, sem chave: se não houver live, o próprio YouTube mostra o aviso. */
const EMBED_URL = `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(canal)}&autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1`;
const YOUTUBE_LIVE_URL = `https://www.youtube.com/channel/${encodeURIComponent(canal)}/live`;
const FACEBOOK_LIVE_URL = `${pagina}/live`;

// ---- estado do som do vídeo, compartilhado entre o vídeo (no fundo) e o botão (por cima) ----
let iframeDoCulto: HTMLIFrameElement | null = null;
let comSom = false;
const ouvintes = new Set<() => void>();

function mudarSom(valor: boolean) {
  comSom = valor;
  ouvintes.forEach((aviso) => aviso());
}

function ouvirSom(aviso: () => void) {
  ouvintes.add(aviso);
  return () => {
    ouvintes.delete(aviso);
  };
}

/** Manda um comando ao player do YouTube pelo IFrame API (sem biblioteca, por postMessage). */
function comando(func: string) {
  iframeDoCulto?.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func, args: [] }),
    "https://www.youtube.com",
  );
}

function ativarSom() {
  comando("unMute");
  comando("playVideo");
  mudarSom(true);
  // a rádio, se estiver tocando, pausa
  window.dispatchEvent(new Event(AVISO_VIDEO_COM_SOM));
}

function tirarSom() {
  comando("mute");
  mudarSom(false);
}

/**
 * Vídeo da transmissão ocupando o carrossel ao vivo inteiro, como "object-cover":
 * o 16:9 é ampliado até cobrir a área, sem faixas pretas (as sobras ficam cortadas).
 * Só é montado na hora do culto; fora dela não existe nem carrega nada.
 */
export function VideoDoCulto() {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    iframeDoCulto = ref.current;
    // se a pessoa ligar a rádio, o vídeo volta para o mudo
    const aoLigarRadio = () => {
      if (comSom) tirarSom();
    };
    window.addEventListener(AVISO_RADIO_LIGOU, aoLigarRadio);
    return () => {
      window.removeEventListener(AVISO_RADIO_LIGOU, aoLigarRadio);
      iframeDoCulto = null;
      mudarSom(false);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ containerType: "size" }}
    >
      <iframe
        ref={ref}
        src={EMBED_URL}
        title="Culto ao vivo no YouTube"
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        tabIndex={-1}
        // os toques passam direto: o som é controlado pelo botão "Ativar som"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-0"
        style={{
          width: "max(100cqw, calc(100cqh * 16 / 9))",
          height: "max(100cqh, calc(100cqw * 9 / 16))",
        }}
      />
    </div>
  );
}

function IconeSom({ ligado }: { ligado: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
      {ligado ? (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      ) : (
        <path d="m16 9 5 6m0-6-5 6" />
      )}
    </svg>
  );
}

function IconeYouTube() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill="currentColor"
      aria-hidden
    >
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.4 3.1-5.4 3.1Z" />
    </svg>
  );
}

function IconeFacebook() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill="currentColor"
      aria-hidden
    >
      <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  );
}

const estiloLink =
  "inline-flex items-center justify-center gap-1.5 rounded-full border border-arca-mostarda/45 bg-[#6e211c]/70 px-3.5 py-2 text-xs font-semibold text-arca-creme shadow-[0_6px_18px_rgba(43,12,10,0.45)] backdrop-blur-sm transition hover:border-arca-mostarda hover:bg-[#6e211c]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arca-mostarda";

/**
 * Embaixo da barra do culto: "Ativar som" (só com o vídeo do YouTube) e os botões para assistir
 * no YouTube e no Facebook, em nova aba. Cada um só aparece se o seu link estiver em dados.ts.
 */
export function BotoesDaTransmissao() {
  const somLigado = useSyncExternalStore(
    ouvirSom,
    () => comSom,
    () => false,
  );
  const temFacebook = pagina !== "";
  if (!temVideoDoCulto && !temFacebook) return null;

  return (
    <div className="mx-auto mt-4 flex w-[min(85vw,22rem)] flex-col items-center gap-3">
      {temVideoDoCulto && (
        <button
          type="button"
          onClick={somLigado ? tirarSom : ativarSom}
          aria-pressed={somLigado}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[#2b0c0a] shadow-[0_8px_24px_rgba(43,12,10,0.5)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arca-mostarda ${somLigado ? "bg-arca-creme/90" : "bg-gradient-to-b from-[#f3d27a] to-[#c9962e] shadow-[0_0_0_4px_rgba(243,210,122,0.22),0_8px_24px_rgba(43,12,10,0.5)]"}`}
        >
          <IconeSom ligado={somLigado} />
          {somLigado ? "Tirar o som do vídeo" : "Ativar som"}
        </button>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {temVideoDoCulto && (
          <a
            href={YOUTUBE_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={estiloLink}
          >
            <IconeYouTube />
            Assistir no YouTube
          </a>
        )}
        {temFacebook && (
          <a
            href={FACEBOOK_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={estiloLink}
          >
            <IconeFacebook />
            Assistir no Facebook
          </a>
        )}
      </div>
    </div>
  );
}
