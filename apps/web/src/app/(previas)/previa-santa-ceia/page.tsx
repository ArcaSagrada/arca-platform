import type { Metadata } from "next";
import { PaginaDoSite } from "../../rascunho/pagina-do-site";

/** Prévia para as pessoas aprovarem antes do lançamento (pedido do dono em 26/12/2026): como se a Santa Ceia estivesse acontecendo agora. */
export const metadata: Metadata = {
  title: "Prévia: Santa Ceia ao vivo",
  description: "Como o site fica na hora da Santa Ceia.",
  robots: { index: false, follow: false },
};

export default function PreviaSantaCeia() {
  return <PaginaDoSite aviso="Demonstração: como fica na hora da Santa Ceia" />;
}
