import { Cabecalho } from "@/components/cabecalho";
import { Rodape } from "@/components/rodape";

/** Layout do site completo (cabeçalho + rodapé). A página "Em construção" fica fora dele. */
export default function LayoutSite({ children }: LayoutProps<"/">) {
  return (
    <>
      <Cabecalho />
      <main className="flex-1">{children}</main>
      <Rodape />
    </>
  );
}
