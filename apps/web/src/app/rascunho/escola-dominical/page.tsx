import type { Metadata } from "next";
import Rascunho from "../page";

/**
 * Prévia da Escola Dominical (pedido do dono em 24/12/2026): a mesma página do rascunho, como se o próximo culto
 * fosse a Escola Dominical. Quem simula é o proximo-culto.tsx, pelo endereço desta página.
 */
export const metadata: Metadata = {
  title: "Prévia da Escola Dominical",
  robots: { index: false, follow: false },
};

export default function PreviaEscolaDominical() {
  return <Rascunho />;
}
