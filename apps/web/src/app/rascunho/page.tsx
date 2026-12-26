import type { Metadata } from "next";
import { PaginaDoSite } from "./pagina-do-site";

/** Rascunho do site completo: só para ver no computador; fora das buscas. */
export const metadata: Metadata = {
  title: "Rascunho",
  robots: { index: false, follow: false },
};

export default function Rascunho() {
  return <PaginaDoSite />;
}
