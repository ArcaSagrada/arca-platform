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
  slogan: "Um lugar de refúgio, fé e comunhão",
  sobre:
    "Somos uma comunidade cristã que acredita no poder transformador do amor de Deus. " +
    "Assim como a arca foi abrigo e salvação, desejamos ser um lugar onde cada pessoa " +
    "encontre acolhimento, cresça na fé e viva em comunhão.",
  versiculo: {
    texto:
      "Pela fé Noé, divinamente avisado das coisas que ainda não se viam, temente a Deus, preparou a arca para a salvação da sua família.",
    referencia: "Hebreus 11:7",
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
