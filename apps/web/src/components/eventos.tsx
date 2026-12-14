import { cacheLife } from "next/cache";
import { eventos, formatarData, proximosEventos } from "@arca/shared";

/**
 * Lista os próximos eventos. Fica em cache e é recalculada diariamente,
 * para que eventos passados saiam da lista sem precisar de novo deploy.
 */
export async function Eventos() {
  "use cache";
  cacheLife("days");

  const lista = proximosEventos(eventos);

  if (lista.length === 0) {
    return <p className="text-center text-arca-suave">Nenhum evento agendado no momento. Volte em breve!</p>;
  }

  return (
    <ul className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      {lista.map((e) => (
        <li key={e.id} className="flex gap-4 rounded-xl border border-arca-borda bg-white p-6 shadow-sm">
          <div className="w-1 shrink-0 rounded bg-arca-ouro" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-arca-madeira">
              {formatarData(e.data)}
              {e.horario && ` · ${e.horario}`}
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-arca-azul">{e.titulo}</h3>
            {e.local && <p className="text-sm text-arca-suave">{e.local}</p>}
            <p className="mt-2 text-arca-suave">{e.descricao}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
