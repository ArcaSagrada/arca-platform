/**
 * Semana da Santa Ceia (pedido do dono em 24/12/2026): começa no domingo anterior e vai até a hora em que a
 * Santa Ceia (2º domingo do mês) começa. Nesse período a foto dela entra no carrossel da abertura.
 * `agora`: data e hora de São Paulo guardadas como UTC. `inicio`: horário da Santa Ceia ("18:00").
 */
export function semanaDaCeia(agora: Date, inicio: string) {
  for (let d = 0; d <= 7; d++) {
    const data = new Date(agora.getTime() + d * 86_400_000);
    const n = data.getUTCDate();
    if (data.getUTCDay() !== 0 || n < 8 || n > 14) continue;
    if (d > 0) return true;
    const [h, m] = inicio.split(":").map(Number);
    if (agora.getUTCHours() * 60 + agora.getUTCMinutes() < h * 60 + m)
      return true;
  }
  return false;
}

/** Dia da próxima Santa Ceia (2º domingo do mês); no próprio dia, vale até o horário de término (`fim`). */
export function diaDaCeia(agora: Date, fim: string) {
  const [h, m] = fim.split(":").map(Number);
  const acabou = agora.getUTCHours() * 60 + agora.getUTCMinutes() >= h * 60 + m;
  for (let d = acabou ? 1 : 0; ; d++) {
    const data = new Date(agora.getTime() + d * 86_400_000);
    const n = data.getUTCDate();
    if (data.getUTCDay() === 0 && n >= 8 && n <= 14) return data;
  }
}
