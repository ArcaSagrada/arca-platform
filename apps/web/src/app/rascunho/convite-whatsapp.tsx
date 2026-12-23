"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { CONVITES, VERSAO_DO_CARTAO } from "../convite/convites";
import { endereco, hora } from "./dados";
import type { useProximoCulto } from "./proximo-culto";

type Prox = ReturnType<typeof useProximoCulto>;

/** Texto do convite, com a formatação do WhatsApp (*negrito* e _itálico_). Sem link (pedido do dono em 23/12/2026). */
function textoDoConvite(p: Prox) {
  return [
    "🕊 *Você é nosso convidado!*",
    "",
    "Venha adorar a Deus conosco na *Igreja Arca Sagrada*.",
    "",
    // sem data e horário: o dia e a hora já estão no cartão (pedido do dono em 23/12/2026)
    ...(p ? [`📖 *${p.nome}*`, ...(p.detalhe ? [`_${p.detalhe}_`] : [])] : []),
    `📍 ${endereco.linha1}, ${endereco.linha2}`,
    "",
    "_Estamos de portas abertas para você e sua família._",
  ].join("\n");
}

/** O computador só deixa copiar imagem em PNG. */
async function paraPng(jpg: Blob) {
  const desenho = await createImageBitmap(jpg);
  const tela = document.createElement("canvas");
  tela.width = desenho.width;
  tela.height = desenho.height;
  tela.getContext("2d")?.drawImage(desenho, 0, 0);
  return new Promise<Blob | null>((pronto) => tela.toBlob(pronto, "image/png"));
}

/**
 * Convite pelo WhatsApp, abaixo da linha do tempo (pedido do dono em 23/12/2026).
 * Manda a imagem do cartão do próximo culto, com o texto como legenda e sem link:
 * - no celular, abre a lista de aplicativos já com a imagem, e a pessoa escolhe o WhatsApp;
 * - no computador, copia o cartão e abre o WhatsApp com o texto, e a pessoa cola a imagem (Ctrl+V).
 * Se o aparelho não deixar, abre o WhatsApp só com o texto.
 */
export function ConviteWhatsApp({ proximo }: { proximo: Prox }) {
  const [aviso, setAviso] = useState("");
  // o cartão já fica baixado: o celular só abre a lista de aplicativos se for na hora do toque
  const cartao = useRef<{ jpg: File; png: Blob | null } | null>(null);
  const slug = CONVITES.find((c) => c.nome === proximo?.nome)?.slug;

  useEffect(() => {
    cartao.current = null;
    if (!slug) return;
    let valendo = true;
    void (async () => {
      try {
        const r = await fetch(`/convite/${slug}.jpg?v=${VERSAO_DO_CARTAO}`);
        if (!r.ok) return;
        const blob = await r.blob();
        const jpg = new File([blob], "convite-arca-sagrada.jpg", {
          type: "image/jpeg",
        });
        const png = await paraPng(blob).catch(() => null);
        if (valendo) cartao.current = { jpg, png };
      } catch {
        // sem o cartão, o botão abre o WhatsApp só com o texto
      }
    })();
    return () => {
      valendo = false;
    };
  }, [slug]);

  const texto = textoDoConvite(proximo);
  const link = `https://api.whatsapp.com/send?text=${encodeURIComponent(texto)}`;

  async function convidar(e: MouseEvent<HTMLAnchorElement>) {
    const c = cartao.current;
    if (!c) return; // segue o link normal, só com o texto
    const celular = window.matchMedia("(pointer: coarse)").matches;
    if (celular) {
      const dados = { files: [c.jpg], text: texto };
      if (!navigator.canShare?.(dados)) return;
      e.preventDefault();
      try {
        await navigator.share(dados);
      } catch (erro) {
        // fechar a lista sem escolher não é erro
        if ((erro as Error).name !== "AbortError") window.location.href = link;
      }
      return;
    }
    if (!c.png || !navigator.clipboard?.write) return;
    e.preventDefault();
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": c.png }),
      ]);
      setAviso("Cartão copiado! Na conversa do WhatsApp, cole com Ctrl+V.");
    } catch {
      setAviso("");
    }
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="mt-6 flex flex-col items-center lg:mt-9">
      <a
        href={link}
        onClick={convidar}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-b from-[#7a2420] to-[#541a15] py-2 pr-6 pl-2 text-left text-arca-creme shadow-[0_10px_24px_-10px_rgba(84,26,21,0.7)] ring-1 ring-[#e3b23c]/60 transition hover:-translate-y-0.5 hover:ring-[#e3b23c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7a2420] motion-reduce:transition-none"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#f3d27a] to-[#c9962e] text-[#541a15]">
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.12 8.12 0 1 1-4.3 15.02l-.31-.19-2.86.83.85-2.78-.2-.32A8.12 8.12 0 0 1 12.04 3.8ZM8.6 7.2c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.75 2.8 4.31 3.81 2.13.84 2.56.67 3.03.63.46-.04 1.49-.61 1.7-1.2.2-.58.2-1.08.14-1.19-.06-.1-.23-.16-.48-.29-.25-.12-1.49-.73-1.72-.82-.23-.08-.4-.12-.57.13-.17.25-.65.82-.8.98-.15.17-.29.19-.54.07-.25-.13-1.06-.4-2.02-1.25-.75-.66-1.25-1.49-1.4-1.74-.14-.25-.01-.38.11-.51.12-.11.26-.3.38-.44.13-.15.17-.25.25-.42.09-.17.05-.31-.02-.44-.06-.12-.56-1.36-.77-1.86-.2-.48-.4-.42-.56-.42Z" />
          </svg>
        </span>
        <span>
          <span className="block font-display text-lg leading-tight italic">
            Convide quem você ama
          </span>
          <span className="mt-0.5 block text-xs text-arca-creme/75">
            {proximo && !proximo.agora
              ? `${proximo.dia}, às ${hora(proximo.inicio)} · pelo WhatsApp`
              : "Envie o convite pelo WhatsApp"}
          </span>
        </span>
      </a>
      <p role="status" className="mt-2 text-center text-sm text-[#7a2420]">
        {aviso}
      </p>
    </div>
  );
}
