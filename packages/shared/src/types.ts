export type DiaSemana =
  | "Domingo"
  | "Segunda"
  | "Terça"
  | "Quarta"
  | "Quinta"
  | "Sexta"
  | "Sábado";

export interface Culto {
  dia: DiaSemana;
  horario: string;
  nome: string;
  descricao?: string;
}

export interface Ministerio {
  id: string;
  nome: string;
  descricao: string;
}

export interface Evento {
  id: string;
  titulo: string;
  /** Data no formato ISO (AAAA-MM-DD) */
  data: string;
  horario?: string;
  local?: string;
  descricao: string;
}

export interface Igreja {
  nome: string;
  /** Denominação, exibida acima do nome (ex.: no logotipo) */
  denominacao: string;
  slogan: string;
  sobre: string;
  versiculo: { texto: string; referencia: string };
  endereco: {
    logradouro: string;
    bairro: string;
    cidade: string;
    uf: string;
    cep: string;
    mapsUrl?: string;
  };
  contato: {
    telefone?: string;
    whatsapp?: string;
    email?: string;
  };
  redes: {
    instagram?: string;
    youtube?: string;
    facebook?: string;
  };
  doacao?: {
    pix?: string;
    banco?: string;
  };
}
