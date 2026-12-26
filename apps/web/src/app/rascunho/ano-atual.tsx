"use client";

import { useSyncExternalStore } from "react";

/** Ano que vai no HTML pronto; o aparelho troca pelo ano de hoje assim que a página abre. */
const ANO_DE_PARTIDA = "2026";

const semAviso = () => () => {};
const anoDeHoje = () =>
  new Intl.DateTimeFormat("pt-BR", {
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(new Date());

/** Ano atual em Brasília, que vira sozinho a cada 1º de janeiro (pedido do dono em 26/12/2026). */
export function AnoAtual() {
  return useSyncExternalStore(semAviso, anoDeHoje, () => ANO_DE_PARTIDA);
}
