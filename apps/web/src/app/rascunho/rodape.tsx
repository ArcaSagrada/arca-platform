import type { ReactNode } from "react";
import Image from "next/image";
import { igreja } from "@arca/shared";
import {
  cultos,
  DIAS,
  endereco,
  hora,
  pix,
  RADIO_URL,
  SANTA_CEIA,
  transmissao,
} from "./dados";
import { AlbumRevelado } from "./album-revelado";
import { AnoAtual } from "./ano-atual";
import { Bilhetes } from "./bilhetes";
import { Paralaxe, Surgir } from "./efeito-surgir";

/**
 * Rodapé (pedido do dono em 26/12/2026). No alto, o "álbum de família", escolhido
 * pelo dono entre três ideias: fundo creme, fotos impressas do carrossel, o convite e os contatos em papéis (bilhete, envelope e mapa).
 * Depois a marca, o menu, os horários e a rádio, e no pé o nome completo com o CNPJ. Tudo vem de dados.ts;
 * YouTube e Facebook só aparecem quando os links forem preenchidos lá.
 */

const NOME_COMPLETO = `${igreja.denominacao} Arca Sagrada`;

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

/**
 * Passagem do creme do álbum para o vinho do rodapé. Um degradê comum muda de ritmo em cada cor e o olho enxerga uma
 * linha ali; esta curva (B-spline cúbica) passa pelas cores sem nenhuma virada e chega parada nas duas pontas.
 */
const TONS = [
  [222, 165, 95, 0],
  [222, 165, 95, 0],
  [222, 165, 95, 0],
  [216, 150, 85, 0.3],
  [200, 122, 70, 0.64],
  [170, 86, 51, 0.88],
  [130, 56, 37, 0.98],
  [95, 36, 26, 1],
  [70, 24, 18, 1],
  [54, 16, 13, 1],
  [54, 16, 13, 1],
  [54, 16, 13, 1],
];
const PASSAGEM = (() => {
  const PASSOS = 48;
  const trechos = TONS.length - 3;
  const cores = Array.from({ length: PASSOS + 1 }, (_, p) => {
    const x = (p / PASSOS) * trechos;
    const i = Math.min(Math.floor(x), trechos - 1);
    const u = x - i;
    const pesos = [
      (1 - u) ** 3 / 6,
      (3 * u ** 3 - 6 * u ** 2 + 4) / 6,
      (-3 * u ** 3 + 3 * u ** 2 + 3 * u + 1) / 6,
      u ** 3 / 6,
    ];
    const [r, g, b, a] = [0, 1, 2, 3].map((canal) =>
      pesos.reduce((soma, peso, k) => soma + peso * TONS[i + k][canal], 0),
    );
    return `rgb(${r.toFixed(1)} ${g.toFixed(1)} ${b.toFixed(1)} / ${a.toFixed(4)}) ${((p / PASSOS) * 100).toFixed(2)}%`;
  });
  return `linear-gradient(to bottom, ${cores.join(", ")})`;
})();

const LINK =
  "inline-block py-1.5 transition-colors duration-300 hover:text-arca-mostarda";

export function Rodape({ menu }: { menu: { href: string; rotulo: string }[] }) {
  return (
    <footer className="relative isolate overflow-clip bg-[#36100d] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-arca-creme">
      {/* álbum de família: fotos impressas sobre a mesa e os contatos */}
      <div className="relative isolate -mx-5 overflow-clip bg-[radial-gradient(ellipse_at_25%_30%,#fffaf0_0%,#f8e8c9_55%,#efd3a2_100%)] px-5 pt-14 pb-32 text-[#541a15] md:pt-20">
        {/* o creme vira o vinho do rodapé aos poucos, passando por dourado e terracota (pedido do dono em 26/12/2026) */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-[31rem]"
          style={{ backgroundImage: PASSAGEM }}
        />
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
            <Bilhetes className="mt-9" />
          </Surgir>
        </div>
      </div>

      {/* sobe o mesmo tanto que a seção de cima desce (pb-32): espaço zero entre as duas, com a cor terminando por trás do menu */}
      <div className="relative isolate -mt-32">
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
              © <AnoAtual /> {NOME_COMPLETO}.{" "}
              <span className="inline-block">
                Todos os direitos reservados.
              </span>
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
