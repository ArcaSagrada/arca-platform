import { useSyncExternalStore } from "react";

/* Aviso de "frase montada": quando as letras da descrição do culto terminam de se encaixar no canto,
   o título da Arca Sagrada desce e o véu vinho sobre a foto recua (pedido do dono em 21/12/2026). */
let fraseMontada = false;
const avisos = new Set<() => void>();

export function avisarFraseMontada() {
  if (fraseMontada) return;
  fraseMontada = true;
  avisos.forEach((a) => a());
}

function ouvirFrase(aviso: () => void) {
  avisos.add(aviso);
  return () => avisos.delete(aviso);
}

export const useFraseMontada = () =>
  useSyncExternalStore(
    ouvirFrase,
    () => fraseMontada,
    () => false,
  );
