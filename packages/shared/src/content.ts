/**
 * Conteúdo institucional da Igreja Arca Sagrada.
 *
 * Fonte única de verdade usada pelo site (apps/web) e pelo app (apps/mobile).
 * ⚠️ Os valores marcados com "TODO" são provisórios: substitua pelos dados reais.
 * No futuro este arquivo pode ser trocado por um CMS/API sem mudar as telas.
 */
import type { Culto, Evento, Igreja, Ministerio } from "./types";

export const igreja: Igreja = {
  nome: "Igreja Arca Sagrada",
  denominacao: "Igreja Evangélica Movimento Pentecostal",
  slogan: "Onde a presença de Deus habita",
  sobre:
    "Somos uma igreja pentecostal que crê no poder transformador do Espírito Santo. " +
    "Assim como a Arca da Aliança era o lugar da presença de Deus no meio do seu povo, " +
    "desejamos ser uma casa onde cada pessoa experimente essa presença, cresça na fé e viva em comunhão.",
  // Citações bíblicas: sempre na Almeida Revista e Corrigida, edição 2009 (ARC, Sociedade Bíblica do Brasil).
  versiculo: {
    texto:
      "E ali virei a ti e falarei contigo de cima do propiciatório, do meio dos dois querubins (que estão sobre a arca do Testemunho), tudo o que eu te ordenar para os filhos de Israel.",
    referencia: "Êxodo 25:22 (ARC)",
  },
  endereco: {
    logradouro: "Rua Exemplo, 123", // TODO
    bairro: "Centro", // TODO
    cidade: "Sua Cidade", // TODO
    uf: "UF", // TODO
    cep: "00000-000", // TODO
    mapsUrl: "https://maps.google.com", // TODO
  },
  contato: {
    telefone: "(00) 0000-0000", // TODO
    whatsapp: "5500000000000", // TODO (somente números, com DDI)
    email: "contato@arcasagrada.com.br", // TODO
  },
  redes: {
    instagram: "https://instagram.com/", // TODO
    youtube: "https://youtube.com/", // TODO
  },
  doacao: {
    pix: "contato@arcasagrada.com.br", // TODO
  },
};

// TODO: confirmar dias e horários reais
export const cultos: Culto[] = [
  { dia: "Domingo", horario: "09:00", nome: "Escola Bíblica", descricao: "Estudo da Palavra para todas as idades" },
  { dia: "Domingo", horario: "18:00", nome: "Culto de Celebração", descricao: "Louvor, adoração e Palavra" },
  { dia: "Quarta", horario: "20:00", nome: "Culto de Oração", descricao: "Intercessão e ensino" },
  { dia: "Sábado", horario: "19:30", nome: "Culto de Jovens" },
];

// TODO: ajustar ministérios reais
export const ministerios: Ministerio[] = [
  { id: "louvor", nome: "Louvor", descricao: "Conduz a igreja em adoração através da música." },
  { id: "infantil", nome: "Arca Kids", descricao: "Ensino bíblico criativo para as crianças." },
  { id: "jovens", nome: "Jovens", descricao: "Comunhão, discipulado e propósito para a nova geração." },
  { id: "casais", nome: "Casais", descricao: "Fortalecendo famílias sobre a Rocha." },
  { id: "acao-social", nome: "Ação Social", descricao: "Servindo a comunidade com amor prático." },
  { id: "intercessao", nome: "Intercessão", descricao: "Sustentando a igreja e a cidade em oração." },
];

// TODO: substituir por eventos reais (ou buscar de uma API/CMS)
export const eventos: Evento[] = [
  {
    id: "conferencia-2027",
    titulo: "Conferência Arca 2027",
    data: "2027-03-20",
    horario: "19:00",
    local: "Templo sede",
    descricao: "Três noites de adoração e Palavra. Traga sua família!",
  },
  {
    id: "batismo-2027",
    titulo: "Culto de Batismo",
    data: "2027-02-07",
    horario: "18:00",
    local: "Templo sede",
    descricao: "Celebração pública da fé. Inscrições com a secretaria.",
  },
];
