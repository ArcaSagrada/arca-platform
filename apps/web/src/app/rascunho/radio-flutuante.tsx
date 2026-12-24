"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";

import { RADIO_LISTA_URL, RADIO_STREAM_URL } from "./dados";
import { OndasDeVoz } from "./efeitos-voz";
import { useProximoCulto } from "./proximo-culto";
import { AVISO_RADIO_LIGOU, AVISO_VIDEO_COM_SOM } from "./transmissao";

/** Volume da primeira vez que a pessoa toca a rádio (bem baixo). */
const VOLUME_INICIAL = 0.15;
const CHAVE_VOLUME = "arca-radio-volume";
const ouvintesVolume = new Set<() => void>();

function lerVolume() {
  const guardado = window.localStorage.getItem(CHAVE_VOLUME);
  const n = Number(guardado);
  return guardado !== null && n >= 0 && n <= 1 ? n : VOLUME_INICIAL;
}

function ouvirVolume(aviso: () => void) {
  ouvintesVolume.add(aviso);
  window.addEventListener("storage", aviso);
  return () => {
    ouvintesVolume.delete(aviso);
    window.removeEventListener("storage", aviso);
  };
}

function guardarVolume(n: number) {
  window.localStorage.setItem(CHAVE_VOLUME, String(n));
  ouvintesVolume.forEach((aviso) => aviso());
}

type Faixa = { titulo: string; artista: string; url: string; duracao: number };

const CHAVE_LISTA = "arca-radio-lista";

/** Um décimo de segundo de silêncio: destrava o som do iPhone no instante do toque. */
const SILENCIO =
  "data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";

/**
 * Baixa a lista de músicas da rádio. Se a internet falhar, tenta mais duas vezes;
 * se ainda assim não vier, usa a última lista guardada neste aparelho.
 */
async function baixarLista(): Promise<unknown> {
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    try {
      const resposta = await fetch(RADIO_LISTA_URL, { cache: "no-store" });
      if (resposta.ok) {
        const texto = await resposta.text();
        const dados = JSON.parse(texto) as { tracks?: unknown[] };
        if (dados.tracks?.length) {
          try {
            window.localStorage.setItem(
              CHAVE_LISTA,
              JSON.stringify({ tracks: dados.tracks }),
            );
          } catch {
            // aparelho sem espaço: segue sem guardar
          }
          return dados;
        }
      }
    } catch {
      // falha de rede: tenta de novo
    }
    await new Promise((ok) => setTimeout(ok, 700));
  }
  const guardada = window.localStorage.getItem(CHAVE_LISTA);
  return guardada ? JSON.parse(guardada) : {};
}

/** Busca a lista de músicas da rádio e calcula o que está tocando agora, como numa rádio ao vivo. */
async function buscarProgramacao(): Promise<{
  faixas: Faixa[];
  indice: number;
  inicio: number;
} | null> {
  const dados = (await baixarLista()) as {
    server_time?: number;
    tracks?: {
      title?: string;
      artist?: string;
      file_url?: string;
      duration?: number;
      status?: string;
      order_index?: number;
    }[];
  };
  const faixas: Faixa[] = (dados.tracks ?? [])
    .filter((t) => t.status === "approved" && t.file_url)
    .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
    .map((t) => ({
      titulo: t.title ?? "",
      artista: t.artist ?? "",
      url: t.file_url!,
      duracao: t.duration ?? 0,
    }));
  if (faixas.length === 0) return null;
  const total = faixas.reduce((soma, f) => soma + f.duracao, 0);
  if (total <= 0) return { faixas, indice: 0, inicio: 0 };
  let resto = ((dados.server_time ?? Date.now()) / 1000) % total;
  for (let i = 0; i < faixas.length; i++) {
    if (resto < faixas[i].duracao) return { faixas, indice: i, inicio: resto };
    resto -= faixas[i].duracao;
  }
  return { faixas, indice: 0, inicio: 0 };
}

function IconeLigar({ tocando }: { tocando: boolean }) {
  return tocando ? (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      className="size-5 translate-x-px"
      fill="currentColor"
      aria-hidden
    >
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

function IconeVolume({ mudo }: { mudo: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
      {mudo ? (
        <path d="m16 9 5 6m0-6-5 6" />
      ) : (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      )}
    </svg>
  );
}

/**
 * Controle da rádio no canto inferior direito: liga/desliga, volume e ondas de voz quando o som está ativo.
 * Toca o link de transmissão (RADIO_STREAM_URL), se houver; senão, a lista de músicas da rádio.
 * Se a rádio não responder, avisa e a pessoa tenta de novo (não abre outra janela).
 */
export function RadioFlutuante() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [tocando, setTocando] = useState(false);
  const [carregando, setCarregando] = useState(false);
  // Primeira vez: volume bem baixo. Depois, o último volume deixado (guardado neste navegador).
  const volume = useSyncExternalStore(
    ouvirVolume,
    lerVolume,
    () => VOLUME_INICIAL,
  );
  const [mudo, setMudo] = useState(false);
  const [aviso, setAviso] = useState("");
  const culto = useProximoCulto();
  const emCulto = culto?.agora ?? false;
  const [faixaAtual, setFaixaAtual] = useState<Faixa | null>(null);
  const lista = useRef<Faixa[]>([]);
  const [analisador, setAnalisador] = useState<AnalyserNode | null>(null);
  const indice = useRef(0);
  // Volume pelo próprio som da página (ganho): funciona também no iPhone,
  // onde o navegador não deixa o site mudar o volume do áudio direto.
  const ganho = useRef<GainNode | null>(null);
  // Enquanto a página troca de música (ou destrava o som), o navegador avisa
  // "pausou" por um instante: isso não é a pessoa pausando.
  const trocando = useRef(false);

  function aplicarVolume(a: HTMLAudioElement) {
    a.muted = mudo;
    if (ganho.current) {
      a.volume = 1;
      ganho.current.gain.value = mudo ? 0 : volume;
    } else {
      a.volume = volume;
    }
  }

  useEffect(() => {
    if (!audio.current) return;
    audio.current.muted = mudo;
    if (ganho.current) {
      audio.current.volume = 1;
      ganho.current.gain.value = mudo ? 0 : volume;
    } else {
      audio.current.volume = volume;
    }
  }, [volume, mudo]);

  useEffect(() => () => audio.current?.pause(), []);

  // Quando a pessoa ativa o som do vídeo do culto, a rádio pausa (para não tocarem juntos).
  useEffect(() => {
    const aoAtivarVideo = () => {
      const a = audio.current;
      if (!a || a.paused) return;
      a.pause();
      a.removeAttribute("src");
      a.load();
      setTocando(false);
      setFaixaAtual(null);
    };
    window.addEventListener(AVISO_VIDEO_COM_SOM, aoAtivarVideo);
    return () => window.removeEventListener(AVISO_VIDEO_COM_SOM, aoAtivarVideo);
  }, []);

  function avisar(texto: string) {
    setAviso(texto);
    window.setTimeout(() => setAviso(""), 4000);
  }

  /** Toca a faixa da lista; ao terminar, passa para a próxima (e volta ao começo no fim). */
  async function tocarFaixa(a: HTMLAudioElement, i: number, inicio = 0) {
    const faixa = lista.current[i];
    indice.current = i;
    setFaixaAtual(faixa);
    // Nome da música e da rádio na tela de bloqueio do celular
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: faixa.titulo || "Rádio Arca Sagrada",
        artist: faixa.artista || "Igreja Arca Sagrada",
        album: "Rádio Arca Sagrada",
        artwork: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      });
    }
    trocando.current = true;
    a.src = faixa.url;
    if (inicio > 0) {
      a.addEventListener(
        "loadedmetadata",
        () => {
          if (inicio < a.duration - 2) a.currentTime = inicio;
        },
        { once: true },
      );
    }
    try {
      await a.play();
    } finally {
      trocando.current = false;
    }
  }

  async function ligarDesligar() {
    if (!audio.current) {
      audio.current = new Audio();
      audio.current.preload = "auto";
      // As músicas da rádio permitem análise do som (efeito de voz de verdade); o link de stream, não se sabe.
      if (RADIO_STREAM_URL === "") {
        audio.current.crossOrigin = "anonymous";
        try {
          const contexto = new AudioContext();
          const no = contexto.createAnalyser();
          no.fftSize = 128;
          no.smoothingTimeConstant = 0.75;
          const g = contexto.createGain();
          contexto.createMediaElementSource(audio.current).connect(g);
          g.connect(no);
          no.connect(contexto.destination);
          ganho.current = g;
          // Se o aparelho pausar o som (tela desligada, ligação), tenta voltar.
          contexto.addEventListener("statechange", () => {
            if (contexto.state !== "running" && !audio.current?.paused)
              void contexto.resume().catch(() => {});
          });
          document.addEventListener("visibilitychange", () => {
            if (contexto.state !== "running" && !audio.current?.paused)
              void contexto.resume().catch(() => {});
          });
          setAnalisador(no);
        } catch {
          // sem análise: o efeito usa o movimento suave
        }
      }
      // Pausa e play vindos de fora da página (controle da tela de bloqueio,
      // fones, ligação): o botão da página acompanha o som de verdade.
      audio.current.addEventListener("pause", () => {
        const el = audio.current;
        if (!el || el.ended || trocando.current) return;
        setTocando(false);
        if ("mediaSession" in navigator)
          navigator.mediaSession.playbackState = "paused";
      });
      audio.current.addEventListener("play", () => {
        const el = audio.current;
        if (!el || el.src.startsWith("data:") || !el.src) return;
        setTocando(true);
        if ("mediaSession" in navigator)
          navigator.mediaSession.playbackState = "playing";
        const ctx = ganho.current?.context as AudioContext | undefined;
        if (ctx && ctx.state !== "running") void ctx.resume().catch(() => {});
      });
      audio.current.addEventListener("ended", () => {
        if (lista.current.length === 0 || !audio.current) return;
        // o silêncio do destravamento terminou: não é fim de música
        if (audio.current.src.startsWith("data:")) return;
        void tocarFaixa(
          audio.current,
          (indice.current + 1) % lista.current.length,
        ).catch(() => setTocando(false));
      });
    }
    const a = audio.current;
    if (tocando) {
      trocando.current = true;
      a.pause();
      trocando.current = false;
      a.removeAttribute("src");
      a.load();
      setTocando(false);
      setFaixaAtual(null);
      return;
    }
    setCarregando(true);
    // iPhone: avisa que é uma rádio (reprodução), para o som continuar
    // com a tela desligada ou com outro aplicativo aberto.
    const sessao = (
      navigator as Navigator & { audioSession?: { type: string } }
    ).audioSession;
    if (sessao) sessao.type = "playback";
    // iPhone: só deixa o som começar dentro do próprio toque. Por isso o som é
    // destravado já aqui, antes de esperar a lista de músicas chegar.
    const contexto = ganho.current?.context as AudioContext | undefined;
    if (contexto && contexto.state !== "running") void contexto.resume();
    aplicarVolume(a);
    trocando.current = true;
    if (RADIO_STREAM_URL === "") {
      a.src = SILENCIO;
      void a.play().catch(() => {});
    }
    try {
      if (RADIO_STREAM_URL !== "") {
        // Link de transmissão ao vivo, quando houver.
        a.src = RADIO_STREAM_URL;
        await a.play();
      } else {
        // Lista de músicas da rádio, começando no ponto em que a rádio está agora.
        const programacao = await buscarProgramacao();
        if (!programacao) {
          avisar("A rádio não respondeu. Tente de novo em instantes.");
          return;
        }
        lista.current = programacao.faixas;
        await tocarFaixa(a, programacao.indice, programacao.inicio);
      }
      setTocando(true);
      // e o vídeo do culto, se estiver com som, volta para o mudo
      window.dispatchEvent(new Event(AVISO_RADIO_LIGOU));
    } catch {
      avisar("Não foi possível tocar a rádio agora.");
    } finally {
      trocando.current = false;
      setCarregando(false);
    }
  }

  const somAtivo = tocando && !mudo && volume > 0;
  const mostrarControles = tocando || emCulto;

  return (
    // no celular, fora do culto, a rádio sobe para o versículo ficar no pé da foto (pedido do dono em 24/12/2026)
    <div
      className={`absolute right-4 ${emCulto ? "bottom-4" : "bottom-[8.5rem]"} z-10 flex origin-bottom-right scale-[0.85] flex-col items-end gap-2 md:right-6 md:bottom-6`}
    >
      {aviso && (
        <p
          role="status"
          className="rounded-full border border-arca-mostarda/30 bg-[#541a15]/90 px-3 py-1.5 text-xs text-arca-creme shadow-lg"
        >
          {aviso}
        </p>
      )}
      <div className="flex items-center gap-3 rounded-full border border-arca-mostarda/45 bg-gradient-to-r from-[#7c2a22]/75 via-[#541a15]/80 to-[#3a110e]/85 py-2 pr-4 pl-2 text-arca-creme shadow-[0_10px_30px_rgba(43,12,10,0.6),inset_0_1px_0_rgba(243,210,122,0.18)] backdrop-blur-md">
        <button
          type="button"
          onClick={ligarDesligar}
          aria-label={tocando ? "Desligar a rádio" : "Ligar a rádio"}
          aria-pressed={tocando}
          className={`relative grid size-10 place-items-center rounded-full ${tocando ? "shadow-[0_0_0_4px_rgba(243,210,122,0.18),0_0_18px_rgba(243,210,122,0.55)]" : ""} bg-gradient-to-b from-[#f3d27a] to-[#c9962e] text-[#2b0c0a] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-arca-mostarda`}
        >
          {carregando ? (
            <span className="size-4 animate-spin rounded-full border-2 border-[#2b0c0a]/30 border-t-[#2b0c0a]" />
          ) : (
            <IconeLigar tocando={tocando} />
          )}
        </button>

        <div className="flex flex-col text-left">
          <span className="text-[10px] font-semibold tracking-[0.18em] text-arca-mostarda uppercase">
            Rádio Arca Sagrada
          </span>
          {emCulto ? (
            <span className="flex items-center gap-1.5 text-xs text-arca-creme">
              {/* Bolinha vermelha pulsando, como sinal de gravação */}
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-red-600 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
              </span>
              Culto ao vivo
            </span>
          ) : (
            <span
              className="max-w-40 truncate text-xs text-arca-creme/70"
              title={
                faixaAtual
                  ? `${faixaAtual.titulo} · ${faixaAtual.artista}`
                  : undefined
              }
            >
              {carregando
                ? "Conectando..."
                : tocando
                  ? faixaAtual?.titulo || "Ao vivo"
                  : "Toque para ouvir"}
            </span>
          )}
        </div>

        {/* Ondas e volume: aparecem com a rádio ligada ou na hora do culto */}
        {mostrarControles && (
          <>
            <OndasDeVoz
              tocando={tocando}
              ativo={somAtivo}
              analisador={analisador}
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMudo((m) => !m)}
                aria-label={mudo ? "Ligar o som" : "Tirar o som"}
                // Área de toque grande, boa para o dedo
                className="-mx-1 grid size-9 place-items-center rounded-full text-arca-creme/80 transition hover:text-arca-mostarda"
              >
                <IconeVolume mudo={mudo || volume === 0} />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={mudo ? 0 : volume}
                onChange={(e) => {
                  guardarVolume(Number(e.target.value));
                  setMudo(false);
                }}
                aria-label="Volume"
                // Cores do site em todos os aparelhos (no iPhone a cor padrão era azul):
                // parte preenchida em mostarda, resto em creme bem claro, bolinha dourada.
                // Tamanho bom para o dedo: área de toque alta e bolinha grande.
                style={
                  { "--v": `${(mudo ? 0 : volume) * 100}%` } as CSSProperties
                }
                className="h-7 w-16 cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#f3d27a] [&::-moz-range-thumb]:shadow-[0_0_0_2px_rgba(43,12,10,0.5)] [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[linear-gradient(to_right,#e3b23c_var(--v),rgba(234,220,192,0.28)_var(--v))] [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,#e3b23c_var(--v),rgba(234,220,192,0.28)_var(--v))] [&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-b [&::-webkit-slider-thumb]:from-[#f3d27a] [&::-webkit-slider-thumb]:to-[#c9962e] [&::-webkit-slider-thumb]:shadow-[0_0_0_2px_rgba(43,12,10,0.5)]"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
