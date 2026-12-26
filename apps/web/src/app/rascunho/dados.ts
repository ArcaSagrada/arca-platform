/**
 * Dados do rascunho do site completo.
 * Por enquanto ficam aqui; depois vão para um banco de dados (decisão do dono em 20/12/2026).
 * Endereço e horários confirmados pelo dono em 20/12/2026.
 */

export const WHATSAPP_URL = "https://wa.me/5511940649581";
/** E-mail de contato da igreja: recebe e encaminha (criado e testado pelo dono em 26/12/2026). */
export const EMAIL = "contato@arcasagrada.org";
export const RADIO_URL = "https://sua-radio.base44.app/radio/arca-sagrada";
/**
 * Link de transmissão ao vivo (stream) da rádio: o endereço do som, que termina por exemplo em .mp3, /stream ou /live.
 * Ainda não temos: a página da rádio não pode ser colocada dentro de outro site. Enquanto estiver vazio,
 * o controle do canto abre a página da rádio numa janela separada. Quando o dono conseguir o link, é só colar aqui.
 */
export const RADIO_STREAM_URL: string = "";

/** Lista pública de músicas da rádio (a mesma que a página da rádio usa para tocar). */
export const RADIO_LISTA_URL =
  "https://radio-arquivos.suaradio.workers.dev/radio/arca-sagrada";

export const endereco = {
  linha1: "Rua Vinte e Cinco de Dezembro, 96",
  linha2: "Jardim Canhema, Diadema - SP",
  cep: "09941-370, Brasil",
};

/** Mapinha do Google com o endereço (incorporação gratuita, sem chave). */
export const MAPA_EMBED =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(`${endereco.linha1}, ${endereco.linha2}`) +
  "&z=16&output=embed";

export const MAPA_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${endereco.linha1}, ${endereco.linha2}`);

/** dia: 0 = domingo ... 6 = sábado */
export type Culto = {
  dia: number;
  inicio: string;
  fim: string;
  nome: string;
  detalhe?: string;
};

export const DIAS = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
];

/** Nomes usados também na régua de comunicação (foto do próximo culto na abertura). */
export const ESCOLA_DOMINICAL = "Escola Dominical";
export const CULTO_DE_ADORACAO = "Culto de Adoração a Deus";

export const cultos: Culto[] = [
  { dia: 0, inicio: "08:00", fim: "10:00", nome: ESCOLA_DOMINICAL },
  { dia: 0, inicio: "18:00", fim: "20:00", nome: CULTO_DE_ADORACAO },
  {
    dia: 2,
    inicio: "08:30",
    fim: "10:00",
    nome: "Manhã com Deus com Propósito",
    detalhe: "Campanha de Oração",
  },
  {
    dia: 2,
    inicio: "19:30",
    fim: "21:00",
    nome: "Noite com Deus com Propósito",
    detalhe: "Campanha de Oração",
  },
  {
    dia: 3,
    inicio: "14:30",
    fim: "16:00",
    nome: "Tarde com Deus com Propósito",
    detalhe: "Campanha de Oração",
  },
  {
    dia: 3,
    inicio: "19:30",
    fim: "21:00",
    nome: "Culto de Aprendizado na Palavra",
  },
  { dia: 4, inicio: "19:30", fim: "21:00", nome: "Culto de Ensino" },
];

export const SANTA_CEIA = {
  nome: "Celebração da Santa Ceia do Senhor",
  quando: "2º domingo do mês",
  inicio: "18:00",
  fim: "20:00",
};

/** Exemplos provisórios: o dono ainda vai mandar os ministérios reais. */
export const ministerios = [
  { nome: "Louvor", texto: "Conduz a igreja em adoração através da música." },
  { nome: "Crianças", texto: "Ensino bíblico para os pequenos." },
  { nome: "Jovens", texto: "Comunhão e discipulado para a nova geração." },
  { nome: "Intercessão", texto: "Sustenta a igreja e a cidade em oração." },
];

export function hora(h: string) {
  const [hh, mm] = h.split(":");
  return mm === "00" ? `${Number(hh)}h` : `${Number(hh)}h${mm}`;
}

/**
 * PIX para dízimos e ofertas (pedido do dono em 21/12/2026).
 * Chave: o CNPJ, informado pelo dono em 24/12/2026. Dentro do código PIX vão só os números.
 * Se ficar vazia, a seção mostra um aviso de "exemplo". Nome: até 25 letras; cidade: até 15 letras, sem acento.
 */
export const pix = {
  chave: "58.164.328/0001-23",
  nome: "IGREJA ARCA SAGRADA",
  cidade: "DIADEMA",
};

/**
 * Transmissão do culto ao vivo (pedido do dono em 22/12/2026).
 * OS LINKS AINDA NÃO FORAM INFORMADOS: enquanto estiverem vazios, o carrossel ao vivo mostra a foto do culto
 * e nenhum botão de "Assistir" aparece.
 */
export const transmissao = {
  /**
   * ID do canal da igreja no YouTube: começa com "UC" e tem 24 letras e números (ex.: UCxxxxxxxxxxxxxxxxxxxxxx).
   * Onde achar: YouTube > foto do perfil > Configurações > Configurações avançadas > "ID do canal".
   * Colar aqui SÓ o ID, sem o endereço. Com ele preenchido, na hora do culto o vídeo ao vivo ocupa
   * o carrossel e aparece o botão "Assistir no YouTube".
   */
  youtubeCanalId: "",
  /**
   * Endereço da página da igreja no Facebook, completo e sem barra no fim (ex.: https://www.facebook.com/nomedapagina).
   * Com ele preenchido, aparece o botão "Assistir no Facebook" (o vídeo do Facebook não entra na página).
   */
  facebookPagina: "",
};
