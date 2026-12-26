"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";

type ItemDoMenu = { href: string; rotulo: string };

const nada = () => () => {};

/**
 * Menu lateral com as mesmas características do Orai por Nós, nas cores da Arca:
 * botão "MENU" com três traços (viram um X), painel de vidro vinho que desliza
 * da direita, itens numerados, fundo da página embaçado. Fecha com o ×, tocando
 * fora, com a tecla Esc ou ao escolher um item.
 */
export function MenuLateral({ itens }: { itens: ItemDoMenu[] }) {
  const [aberto, setAberto] = useState(false);
  // O painel vai direto no <body>: dentro da barra do topo (que tem vidro fosco)
  // ele ficaria preso ao tamanho da barra.
  const montado = useSyncExternalStore(
    nada,
    () => true,
    () => false,
  );
  const botaoRef = useRef<HTMLButtonElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);
  const estavaAberto = useRef(false);

  useEffect(() => {
    if (!aberto) {
      // Ao fechar, o foco do teclado volta para o botão que abriu o menu.
      if (estavaAberto.current)
        botaoRef.current?.focus({ preventScroll: true });
      estavaAberto.current = false;
      return;
    }
    estavaAberto.current = true;
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    fecharRef.current?.focus({ preventScroll: true });
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", tecla);
    };
  }, [aberto]);

  const fechar = () => setAberto(false);

  // Com o menu aberto a página fica travada (sem rolar), e o navegador não
  // consegue ir até a seção. Por isso: fecha, destrava e só então vai até ela.
  const irPara = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    fechar();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView();
      history.replaceState(null, "", href);
    }, 30);
  };

  return (
    <>
      <button
        ref={botaoRef}
        type="button"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={aberto}
        aria-controls="menu-lateral"
        onClick={() => setAberto(!aberto)}
        className="flex items-center gap-[11px] py-3 text-[9px] font-bold tracking-[2px] text-arca-creme transition hover:text-arca-mostarda"
      >
        <span>MENU</span>
        <span className="inline-flex w-[23px] flex-col justify-center gap-1">
          <i
            className={`h-px bg-current transition-transform duration-250 ${aberto ? "translate-y-[5px] rotate-45" : ""}`}
          />
          <i
            className={`h-px bg-current transition-opacity duration-250 ${aberto ? "opacity-0" : ""}`}
          />
          <i
            className={`h-px bg-current transition-transform duration-250 ${aberto ? "-translate-y-[5px] -rotate-45" : ""}`}
          />
        </span>
      </button>

      {montado &&
        createPortal(
          <>
            {/* Fundo da página embaçado: tocar nele fecha o menu */}
            <div
              aria-hidden
              onClick={fechar}
              className={`fixed inset-0 z-[60] bg-[rgba(20,4,3,0.27)] backdrop-blur-[2px] transition-[opacity,visibility] duration-350 ${
                aberto ? "visible opacity-100" : "invisible opacity-0"
              }`}
            />

            <aside
              id="menu-lateral"
              aria-label="Menu principal"
              aria-hidden={!aberto}
              inert={!aberto}
              className={`fixed top-0 right-0 z-[61] flex h-dvh w-[min(420px,94vw)] flex-col overflow-y-auto overscroll-contain border-l border-white/15 bg-[#4a1511]/60 px-[27px] py-[clamp(16px,3.5dvh,30px)] text-arca-creme shadow-[-24px_0_70px_rgba(0,0,0,0.16)] backdrop-blur-[26px] backdrop-saturate-[1.45] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,0.8,0.25,1)] md:w-[min(460px,92vw)] md:px-[42px] ${
                aberto ? "translate-x-0" : "translate-x-[calc(100%+120px)]"
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/25 pb-[clamp(16px,3.8dvh,35px)]">
                <a
                  href="#inicio"
                  onClick={(e) => irPara(e, "#inicio")}
                  className="flex items-center gap-2"
                >
                  <Image
                    src="/arca-simbolo.svg"
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    className="-my-2 size-14 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                  />
                  <span className="flex flex-col items-center leading-none">
                    <span className="text-[8px] font-semibold tracking-[0.35em] text-arca-creme/75 uppercase">
                      Igreja
                    </span>
                    <span className="mt-0.5 font-display text-sm font-bold tracking-wider text-arca-mostarda">
                      Arca Sagrada
                    </span>
                    <span className="mt-0.5 -mr-[0.35em] self-end text-[6.5px] font-semibold tracking-[0.35em] text-arca-creme/75 uppercase">
                      Diadema
                    </span>
                  </span>
                </a>

                <button
                  ref={fecharRef}
                  type="button"
                  aria-label="Fechar menu"
                  onClick={fechar}
                  className="grid size-[42px] place-items-center rounded-full border border-white/45 bg-white/[0.07] text-[28px] leading-none font-light transition hover:border-arca-mostarda hover:text-arca-mostarda"
                >
                  ×
                </button>
              </div>

              <div className="mt-[clamp(16px,4dvh,38px)] mb-[clamp(8px,1.8dvh,16px)] text-[9px] tracking-[3px] text-arca-mostarda">
                NAVEGAÇÃO
              </div>

              <nav className="flex flex-col">
                {itens.map((item, i) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => irPara(e, item.href)}
                    className="grid grid-cols-[32px_1fr] items-center gap-3 border-b border-white/[0.18] py-[clamp(7px,2.1dvh,18px)] font-display text-[clamp(15px,3dvh,18px)] font-medium transition-[color,padding] duration-200 hover:pl-[7px] hover:text-arca-mostarda md:text-[clamp(15px,3dvh,19px)]"
                  >
                    <span className="font-sans text-[9px] font-semibold tracking-[1px] text-arca-mostarda/75">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.rotulo}
                  </a>
                ))}
              </nav>

              <div className="mt-auto border-t border-white/25 pt-[clamp(12px,2.6dvh,24px)]">
                <span className="text-[9px] tracking-[3px] text-arca-mostarda">
                  ARCASAGRADA.ORG
                </span>
                <p className="mt-1 text-[11px] leading-[1.8] text-arca-creme/75">
                  Diadema · São Paulo
                </p>
              </div>
            </aside>
          </>,
          document.body,
        )}
    </>
  );
}
