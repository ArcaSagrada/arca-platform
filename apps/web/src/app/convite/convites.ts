import { cultos, SANTA_CEIA } from "../rascunho/dados";

/**
 * Convite pelo WhatsApp (pedido do dono em 23/12/2026): cada culto tem um endereço e um cartão próprios.
 * O WhatsApp lê o endereço e mostra o cartão (imagem em public/convite, feita por scripts/gerar-convites.mjs).
 */
const SITE = "https://arcasagrada.org";

/** O WhatsApp guarda o cartão de cada endereço: ao mudar o desenho, aumentar este número para ele buscar o novo. */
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

/** Endereço do convite do culto com esse nome (ou o do site, se não houver). */
export function linkDoConvite(nome?: string) {
  const convite = CONVITES.find((c) => c.nome === nome);
  return convite
    ? `${SITE}/convite/${convite.slug}?v=${VERSAO_DO_CARTAO}`
    : SITE;
}
