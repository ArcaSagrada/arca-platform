import { cultos, SANTA_CEIA } from "../rascunho/dados";

/**
 * Convite pelo WhatsApp (pedido do dono em 23/12/2026): cada culto tem um endereço e um cartão próprios.
 * O WhatsApp lê o endereço e mostra o cartão (imagem em public/convite, feita por scripts/gerar-convites.mjs).
 */
const SITE = "https://arcasagrada.org";

/** Muda o endereço da imagem do cartão: aumentar este número quando o desenho mudar. */
export const VERSAO_DO_CARTAO = 3;

const montar = (
  slug: string,
  dia: number,
  inicio: string,
  frase: [string, string],
) => {
  const culto = cultos.find((c) => c.dia === dia && c.inicio === inicio);
  return culto ? [{ slug, frase, quando: "", ...culto }] : [];
};

export const CONVITES = [
  ...montar("terca-manha", 2, "08:30", ["Com Deus,", "com propósito."]),
  ...montar("terca-noite", 2, "19:30", ["Com Deus,", "com propósito."]),
  ...montar("quarta-tarde", 3, "14:30", ["Uma pausa", "na sua tarde."]),
  ...montar("quarta-noite", 3, "19:30", ["Aprender", "na Palavra."]),
  ...montar("quinta-noite", 4, "19:30", ["Firmados", "na Palavra."]),
  ...montar("domingo-manha", 0, "08:00", ["Adorar", "em família."]),
  ...montar("domingo-noite", 0, "18:00", ["Adorar", "em família."]),
  {
    slug: "santa-ceia",
    frase: ["À mesa", "com o Senhor."] as [string, string],
    dia: 0,
    detalhe: undefined,
    ...SANTA_CEIA,
  },
];

/**
 * Endereço curto de cada convite, ex.: arcasagrada.org/quarta (pedido do dono em 23/12/2026).
 * Quem leva do endereço curto para a página é o "rewrites" do next.config.ts: mudar nos dois lugares.
 * O WhatsApp guarda o cartão de cada endereço por um tempo: se o desenho mudar, ele pode demorar a mostrar o novo.
 */
export const LINK_CURTO: Record<string, string> = {
  "terca-manha": "terca-manha",
  "terca-noite": "terca-noite",
  "quarta-tarde": "quarta",
  "quarta-noite": "quarta-noite",
  "quinta-noite": "quinta",
  "domingo-manha": "domingo-manha",
  "domingo-noite": "domingo-noite",
  "santa-ceia": "santa-ceia",
};

/** Endereço do convite do culto com esse nome (ou o do site, se não houver). */
export function linkDoConvite(nome?: string) {
  const convite = CONVITES.find((c) => c.nome === nome);
  return convite ? `${SITE}/${LINK_CURTO[convite.slug]}` : SITE;
}
