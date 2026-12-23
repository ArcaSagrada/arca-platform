import type { Metadata } from "next";
import Rascunho from "../page";

/**
 * Prévia da Santa Ceia (pedido do dono em 23/12/2026): a mesma página do rascunho, como se a Santa Ceia
 * estivesse acontecendo agora. Quem simula é o proximo-culto.tsx, pelo endereço desta página.
 */
export const metadata: Metadata = {
  title: "Prévia da Santa Ceia",
  robots: { index: false, follow: false },
};

export default function PreviaSantaCeia() {
  return <Rascunho />;
}
