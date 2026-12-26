import { pix } from "./dados";

/** Chave mostrada enquanto a igreja não informa a verdadeira (pedido do dono em 21/12/2026). */
export const CHAVE_EXEMPLO = "chave-de-exemplo";

/** Campo do padrão PIX (BR Code): identificador + tamanho com 2 dígitos + valor. */
function campo(id: string, valor: string) {
  return id + String(valor.length).padStart(2, "0") + valor;
}

/** Conferência CRC16-CCITT que fecha o código PIX. */
function crc16(texto: string) {
  let crc = 0xffff;
  for (let i = 0; i < texto.length; i++) {
    crc ^= texto.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

const semAcento = (t: string) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Chave como vai no código: o CNPJ sem pontos, barra e traço; as outras chaves ficam como estão. */
const chaveNoCodigo = (chave: string) =>
  /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(chave)
    ? chave.replace(/\D/g, "")
    : chave;

/** Código "copia e cola" do PIX, sem valor fixo: a pessoa escolhe quanto ofertar no aplicativo do banco. */
export function codigoPix(chave: string) {
  const corpo =
    campo("00", "01") +
    campo(
      "26",
      campo("00", "br.gov.bcb.pix") + campo("01", chaveNoCodigo(chave)),
    ) +
    campo("52", "0000") +
    campo("53", "986") +
    campo("58", "BR") +
    campo("59", semAcento(pix.nome).slice(0, 25)) +
    campo("60", semAcento(pix.cidade).slice(0, 15)) +
    campo("62", campo("05", "***")) +
    "6304";
  return corpo + crc16(corpo);
}
