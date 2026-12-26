import type { Metadata } from "next";
import { PaginaDoSite } from "../../rascunho/pagina-do-site";

/** Prévia para as pessoas aprovarem antes do lançamento (pedido do dono em 26/12/2026): como se o Culto de Adoração a Deus estivesse acontecendo agora. */
export const metadata: Metadata = {
  title: "Prévia: culto ao vivo",
  description: "Como o site fica na hora do culto.",
  robots: { index: false, follow: false },
};

export default function PreviaCulto() {
  return <PaginaDoSite aviso="Demonstração: como fica na hora do culto" />;
}
