import type { Metadata } from "next";
import { PaginaDoSite } from "../../rascunho/pagina-do-site";

/** Prévia para as pessoas aprovarem antes do lançamento (pedido do dono em 26/12/2026): a página como está, com o próximo culto pela data real. */
export const metadata: Metadata = {
  title: "Prévia do site",
  description: "Conheça o novo site da igreja antes de ir ao ar.",
  robots: { index: false, follow: false },
};

export default function PreviaSite() {
  return <PaginaDoSite aviso="Prévia para aprovação" />;
}
