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
      const altura = document.getElementById("barra-topo")?.offsetHeight ?? 64;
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
      className={`fixed inset-x-0 top-0 z-30 border-b transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300 ease-out ${
        rolou
          ? "border-white/15 bg-[#2b0c0a]/60 shadow-[0_8px_28px_rgba(0,0,0,0.1)] backdrop-blur-[26px] backdrop-saturate-[1.45]"
          : "border-transparent bg-[#2b0c0a]/10 backdrop-blur-[5px] backdrop-saturate-[1.2]"
      }`}
    >
      {children}
    </header>
  );
}
