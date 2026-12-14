import type { ReactNode } from "react";

export function Secao({
  id,
  titulo,
  subtitulo,
  escura = false,
  children,
}: {
  id: string;
  titulo: string;
  subtitulo?: string;
  escura?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={escura ? "bg-arca-azul text-white" : ""}>
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <header className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">{titulo}</h2>
          <span className="mx-auto mt-3 block h-1 w-16 rounded bg-arca-ouro" />
          {subtitulo && (
            <p className={`mx-auto mt-4 max-w-2xl ${escura ? "text-white/80" : "text-arca-suave"}`}>{subtitulo}</p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
