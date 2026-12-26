"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Barra do topo com o mesmo efeito da barra do Orai por Nós:
 * fica por cima da foto da abertura, quase transparente, com um vidro fosco leve;
 * quando a abertura passa por baixo dela (ao rolar a página), o vidro fica mais
 * escuro e mais fosco, com uma linha fina embaixo e uma sombra suave.
 */
export function BarraTopo({ children }: { children: ReactNode }) {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const conferir = () => {
      const abertura = document.getElementById("inicio");
      const altura =
        document.getElementById("barra-topo")?.getBoundingClientRect().bottom ??
        64;
      setRolou(
        abertura
          ? abertura.getBoundingClientRect().bottom <= altura
          : window.scrollY > 50,
      );
    };
    conferir();
    window.addEventListener("scroll", conferir, { passive: true });
    window.addEventListener("resize", conferir);
    return () => {
      window.removeEventListener("scroll", conferir);
      window.removeEventListener("resize", conferir);
    };
  }, []);

  return (
    <header
      id="barra-topo"
      className={`fixed inset-x-0 top-(--aviso,0px) z-30 border-b transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300 ease-out ${
        rolou
          ? "border-white/15 bg-[#2b0c0a]/60 shadow-[0_8px_28px_rgba(0,0,0,0.1)] backdrop-blur-[26px] backdrop-saturate-[1.45]"
          : "border-transparent [text-shadow:0_1px_4px_rgba(43,12,10,0.85),0_0_12px_rgba(43,12,10,0.6)]"
      }`}
    >
      {/* sobre a foto da abertura: o vidro vai sumindo para baixo, sem o corte reto da barra (pedido do dono em 24/12/2026) */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[135%] backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,#000_62%,transparent_100%)] transition-opacity duration-300 ${rolou ? "opacity-0" : "opacity-100"}`}
      />
      {children}
    </header>
  );
}
