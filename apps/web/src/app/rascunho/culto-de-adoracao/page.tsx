import type { Metadata } from "next";
import Rascunho from "../page";

/**
 * Prévia do Culto de Adoração a Deus (pedido do dono em 24/12/2026): a mesma página do rascunho, como se o próximo culto
 * fosse o Culto de Adoração a Deus. Quem simula é o proximo-culto.tsx, pelo endereço desta página.
 */
export const metadata: Metadata = {
  title: "Prévia do Culto de Adoração",
  robots: { index: false, follow: false },
};

export default function PreviaCultoDeAdoracao() {
  return <Rascunho />;
}
