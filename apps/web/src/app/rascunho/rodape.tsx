import type { ReactNode } from "react";
import Image from "next/image";
import { igreja } from "@arca/shared";
import {
  cultos,
  DIAS,
  EMAIL,
  endereco,
  hora,
  MAPA_URL,
  pix,
  RADIO_URL,
  SANTA_CEIA,
  transmissao,
  WHATSAPP_URL,
} from "./dados";
import { AlbumRevelado } from "./album-revelado";
import { Paralaxe, Surgir } from "./efeito-surgir";

/**
 * Rodapé (pedido do dono em 26/12/2026). No alto, o "álbum de família", escolhido
 * pelo dono entre três ideias: fundo creme, fotos impressas do carrossel, o convite e os contatos em lista.
 * Depois a marca, o menu, os horários e a rádio, e no pé o nome completo com o CNPJ. Tudo vem de dados.ts;
 * YouTube e Facebook só aparecem quando os links forem preenchidos lá.
 */

const NOME_COMPLETO = `${igreja.denominacao} Arca Sagrada`;

/** "https://wa.me/55DDNNNNNNNNN" vira "(DD) NNNNN-NNNN", para o número ficar num lugar só (dados.ts). */
const numeroWhatsApp = WHATSAPP_URL.replace(
  /^.*\/55(\d{2})(\d{5})(\d{4})$/,
  "($1) $2-$3",
);

/** Um dia por linha, com todos os horários dele: "Domingo", "8h e 18h". */
const horarios = DIAS.map((dia, i) => ({
  dia,
  horas: cultos
    .filter((c) => c.dia === i)
    .map((c) => hora(c.inicio))
    .join(" e "),
})).filter((h) => h.horas);

const canais = [
  { nome: "Rádio Arca Sagrada", href: RADIO_URL },
  {
    nome: "YouTube",
    href:
      transmissao.youtubeCanalId &&
      `https://www.youtube.com/channel/${transmissao.youtubeCanalId}`,
  },
  { nome: "Facebook", href: transmissao.facebookPagina },
].filter((c) => c.href);

const contatos = [
  {
    acao: "Falar no WhatsApp",
    dado: numeroWhatsApp,
    href: WHATSAPP_URL,
    icone: (
      <>
        <path d="M3.5 20.5 5 16.2a8.5 8.5 0 1 1 3.2 3.1Z" />
        <path d="M9 8.8c0 3.4 2.8 6.2 6.2 6.2l.8-1.7-2-1-1 .9a4.6 4.6 0 0 1-2.2-2.2l.9-1-1-2Z" />
      </>
    ),
  },
  {
    acao: "Enviar um e-mail",
    dado: EMAIL,
    href: `mailto:${EMAIL}`,
    icone: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="m4 7.5 8 6 8-6" />
      </>
    ),
  },
  {
    acao: "Como chegar",
    dado: endereco.linha1,
    complemento: endereco.linha2,
    href: MAPA_URL,
    icone: (
      <>
        <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
];

function Titulo({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[10px] font-semibold tracking-[0.3em] text-arca-mostarda uppercase">
      {children}
    </h3>
  );
}

function Icone({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[1.1rem] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const LINK =
  "inline-block py-1.5 transition-colors duration-300 hover:text-arca-mostarda";

export function Rodape({ menu }: { menu: { href: string; rotulo: string }[] }) {
  return (
    <footer className="relative isolate overflow-clip bg-[#36100d] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-arca-creme">
      {/* álbum de família: fotos impressas sobre a mesa e os contatos */}
      <div className="-mx-5 overflow-clip bg-[radial-gradient(ellipse_at_25%_30%,#fffaf0_0%,#f8e8c9_55%,#efd3a2_100%)] px-5 py-14 text-[#541a15] md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-12">
          <Surgir className="relative mx-auto aspect-[5/4] w-full max-w-lg">
            <AlbumRevelado />
          </Surgir>
          <Surgir atraso={120}>
            <p className="font-display text-4xl leading-[1.08] font-semibold tracking-tight lg:text-5xl xl:text-6xl">
              Venha fazer parte
              <span className="block text-[#a8431f] italic">
                desta família.
              </span>
            </p>
            <p className="mt-4 text-lg text-balance text-[#754032] lg:text-xl">
              Junte-se a nós, juntos somos mais fortes.
            </p>
            <ul className="mt-6 border-t border-[#541a15]/20 md:mt-8">
              {contatos.map((c) => (
                <li key={c.acao} className="border-b border-[#541a15]/20">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="group flex items-center gap-4 py-4 transition-colors duration-300 hover:text-[#a8431f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8431f]"
                  >
                    <span className="text-[#a8431f] [&_svg]:size-6">
                      <Icone>{c.icone}</Icone>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold">
                        {c.acao}
                      </span>
                      <span className="block text-sm text-[#754032]">
                        {c.dado}
                        {c.complemento && `, ${c.complemento}`}
                      </span>
                    </span>
                    <span className="transition-transform group-hover:translate-x-1">
                      <Icone>
                        <path d="m9 5 7 7-7 7" />
                      </Icone>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Surgir>
        </div>
      </div>

      <div className="relative isolate pt-4 md:pt-6">
        <Paralaxe fator={0.15} className="absolute inset-0 -z-10">
          <p className="absolute top-2 right-[-3%] font-display text-[clamp(7rem,24vw,20rem)] leading-none font-semibold text-arca-creme/[0.05] italic select-none">
            Arca
          </p>
        </Paralaxe>
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-[0.65fr_1fr] gap-x-6 gap-y-10 pt-8 text-sm text-arca-creme/80 lg:grid-cols-[1.5fr_0.8fr_1.1fr_1.3fr] lg:gap-x-12">
            {/* marca */}
            <div className="col-span-2 flex items-center gap-4 lg:col-span-1 lg:flex-col lg:items-start">
              <Image
                src="/arca-simbolo.svg"
                alt=""
                width={96}
                height={96}
                unoptimized
                className="-my-3 size-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] lg:size-24"
              />
              <div>
                <p className="font-display text-2xl font-bold text-arca-mostarda">
                  Arca Sagrada
                </p>
                <p className="mt-1 font-display text-base italic">
                  {igreja.slogan}
                </p>
              </div>
            </div>

            <nav aria-label="Menu do rodapé">
              <Titulo>Navegue</Titulo>
              <ul className="mt-3">
                {menu.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={LINK}>
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <Titulo>Cultos</Titulo>
              <dl className="mt-3">
                {horarios.map((h) => (
                  <div
                    key={h.dia}
                    className="flex flex-wrap justify-between gap-x-3 py-1.5"
                  >
                    <dt>{h.dia}</dt>
                    <dd className="font-semibold text-arca-creme">{h.horas}</dd>
                  </div>
                ))}
                <div className="mt-2 border-t border-arca-creme/15 pt-3">
                  <dt className="font-semibold text-arca-mostarda">
                    Santa Ceia
                  </dt>
                  <dd>
                    {SANTA_CEIA.quando}, às {hora(SANTA_CEIA.inicio)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <Titulo>Acompanhe</Titulo>
              <ul className="mt-3">
                {canais.map((c) => (
                  <li key={c.nome}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK}
                    >
                      {c.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* pé */}
          <div className="mt-10 flex flex-col gap-4 border-t border-arca-creme/15 pt-6 text-xs leading-relaxed text-arca-creme/65 md:flex-row md:items-center md:justify-between">
            <p>
              © {NOME_COMPLETO}
              <span className="block">
                CNPJ {pix.chave} · CEP {endereco.cep.split(",")[0]}
              </span>
            </p>
            <a
              href="#inicio"
              className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-arca-creme transition-colors duration-300 hover:text-arca-mostarda md:self-auto"
            >
              Voltar ao início
              <Icone>
                <path d="M12 19V5m-6 6 6-6 6 6" />
              </Icone>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
