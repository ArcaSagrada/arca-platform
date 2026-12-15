import { cultos, cultosPorDia, igreja, linkWhatsApp, ministerios } from "@arca/shared";
import { Eventos } from "@/components/eventos";
import type { Metadata } from "next";
import { Secao } from "@/components/secao";

// Prévia interna do site completo enquanto a página inicial está "Em construção".
export const metadata: Metadata = {
  title: "Prévia",
  robots: { index: false, follow: false },
};

export default function Previa() {
  const { endereco, contato, doacao } = igreja;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-arca-azul to-arca-azul-escuro text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center md:py-36">
          <p className="text-sm uppercase tracking-[0.3em] text-arca-ouro">Seja bem-vindo à</p>
          <h1 className="mt-4 font-serif text-4xl font-bold md:text-6xl">{igreja.nome}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{igreja.slogan}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#cultos"
              className="rounded-full bg-arca-ouro px-6 py-3 font-semibold text-arca-azul-escuro transition hover:brightness-110"
            >
              Horários dos cultos
            </a>
            <a
              href="#contato"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              Como chegar
            </a>
          </div>
        </div>
        <svg aria-hidden className="block w-full text-arca-fundo" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path fill="currentColor" d="M0 30 Q180 0 360 30 T720 30 T1080 30 T1440 30 V60 H0Z" />
        </svg>
      </section>

      {/* Sobre */}
      <Secao id="sobre" titulo="Quem somos">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-arca-suave">{igreja.sobre}</p>
          <blockquote className="mt-10 rounded-xl border-l-4 border-arca-ouro bg-white p-6 text-left shadow-sm">
            <p className="font-serif text-xl italic">“{igreja.versiculo.texto}”</p>
            <footer className="mt-3 text-sm font-semibold text-arca-madeira">{igreja.versiculo.referencia}</footer>
          </blockquote>
        </div>
      </Secao>

      {/* Cultos */}
      <Secao id="cultos" titulo="Nossos cultos" subtitulo="Venha nos visitar. Há um lugar para você e sua família." escura>
        <div className="flex flex-wrap justify-center gap-6">
          {cultosPorDia(cultos).map(({ dia, cultos: doDia }) => (
            <div key={dia} className="w-full rounded-xl bg-white/5 p-6 ring-1 ring-white/10 sm:w-64">
              <h3 className="font-serif text-xl text-arca-ouro">{dia}</h3>
              <ul className="mt-4 space-y-4">
                {doDia.map((c) => (
                  <li key={c.nome}>
                    <p className="text-2xl font-semibold">{c.horario}</p>
                    <p className="font-medium">{c.nome}</p>
                    {c.descricao && <p className="text-sm text-white/70">{c.descricao}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Secao>

      {/* Ministérios */}
      <Secao id="ministerios" titulo="Ministérios" subtitulo="Encontre seu lugar para servir e crescer.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ministerios.map((m) => (
            <article key={m.id} className="rounded-xl border border-arca-borda bg-white p-6 shadow-sm transition hover:shadow-md">
              <h3 className="font-serif text-xl font-semibold text-arca-azul">{m.nome}</h3>
              <p className="mt-2 text-arca-suave">{m.descricao}</p>
            </article>
          ))}
        </div>
      </Secao>

      {/* Eventos */}
      <Secao id="eventos" titulo="Próximos eventos">
        <Eventos />
      </Secao>

      {/* Contribua */}
      {doacao?.pix && (
        <Secao
          id="contribua"
          titulo="Contribua"
          subtitulo="Sua oferta sustenta a obra de Deus e os projetos sociais da igreja."
          escura
        >
          <div className="mx-auto max-w-md rounded-xl bg-white p-8 text-center text-arca-texto shadow-lg">
            <p className="text-sm uppercase tracking-widest text-arca-suave">Chave PIX</p>
            <p className="mt-2 break-all font-mono text-lg font-semibold text-arca-azul">{doacao.pix}</p>
            {doacao.banco && <p className="mt-2 text-sm text-arca-suave">{doacao.banco}</p>}
          </div>
        </Secao>
      )}

      {/* Contato */}
      <Secao id="contato" titulo="Fale conosco">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-arca-borda bg-white p-6">
            <h3 className="font-serif text-xl font-semibold text-arca-azul">Endereço</h3>
            <address className="mt-3 not-italic text-arca-suave">
              {endereco.logradouro}
              <br />
              {endereco.bairro} – {endereco.cidade}/{endereco.uf}
              <br />
              CEP {endereco.cep}
            </address>
            {endereco.mapsUrl && (
              <a
                href={endereco.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-arca-madeira hover:underline"
              >
                Abrir no mapa →
              </a>
            )}
          </div>
          <div className="rounded-xl border border-arca-borda bg-white p-6">
            <h3 className="font-serif text-xl font-semibold text-arca-azul">Contato</h3>
            <ul className="mt-3 space-y-2 text-arca-suave">
              {contato.telefone && <li>Telefone: {contato.telefone}</li>}
              {contato.email && (
                <li>
                  E-mail:{" "}
                  <a href={`mailto:${contato.email}`} className="text-arca-madeira hover:underline">
                    {contato.email}
                  </a>
                </li>
              )}
            </ul>
            {contato.whatsapp && (
              <a
                href={linkWhatsApp(contato.whatsapp, "Olá! Vim pelo site da Arca Sagrada.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full bg-[#25D366] px-5 py-2 font-semibold text-white hover:brightness-105"
              >
                Falar no WhatsApp
              </a>
            )}
          </div>
        </div>
      </Secao>
    </>
  );
}
