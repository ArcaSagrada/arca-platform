import type { Culto, DiaSemana } from "./types";

const ORDEM_DIAS: DiaSemana[] = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

/** Agrupa os cultos por dia da semana, na ordem do calendário. */
export function cultosPorDia(cultos: Culto[]): { dia: DiaSemana; cultos: Culto[] }[] {
  return ORDEM_DIAS.map((dia) => ({
    dia,
    cultos: cultos.filter((c) => c.dia === dia).sort((a, b) => a.horario.localeCompare(b.horario)),
  })).filter((g) => g.cultos.length > 0);
}

/** Formata uma data ISO (AAAA-MM-DD) como "20 de março de 2027". */
export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Eventos de hoje em diante, ordenados por data. */
export function proximosEventos<T extends { data: string }>(eventos: T[], hoje = new Date()): T[] {
  const ref = hoje.toISOString().slice(0, 10);
  return eventos.filter((e) => e.data >= ref).sort((a, b) => a.data.localeCompare(b.data));
}

export function linkWhatsApp(numero: string, mensagem = ""): string {
  return `https://wa.me/${numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;
}
