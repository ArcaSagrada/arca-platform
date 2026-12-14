import { igreja } from "@arca/shared";

export function Rodape() {
  const { endereco, redes } = igreja;
  return (
    <footer className="bg-arca-azul-escuro text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm md:grid-cols-3">
        <div>
          <p className="font-serif text-lg text-white">{igreja.nome}</p>
          <p className="mt-1">{igreja.slogan}</p>
        </div>
        <address className="not-italic">
          {endereco.logradouro} – {endereco.bairro}
          <br />
          {endereco.cidade}/{endereco.uf} · CEP {endereco.cep}
        </address>
        <div className="flex gap-4 md:justify-end">
          {redes.instagram && (
            <a href={redes.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-arca-ouro">
              Instagram
            </a>
          )}
          {redes.youtube && (
            <a href={redes.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-arca-ouro">
              YouTube
            </a>
          )}
          {redes.facebook && (
            <a href={redes.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-arca-ouro">
              Facebook
            </a>
          )}
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {igreja.nome}. Todos os direitos reservados.
      </p>
    </footer>
  );
}
