import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sem conexão" };

export default function Offline() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-32 text-center">
      <h1 className="font-serif text-3xl font-semibold text-arca-azul">Você está sem conexão</h1>
      <p className="mt-4 text-arca-suave">
        Verifique sua internet e tente novamente. As páginas que você já visitou continuam disponíveis.
      </p>
    </div>
  );
}
