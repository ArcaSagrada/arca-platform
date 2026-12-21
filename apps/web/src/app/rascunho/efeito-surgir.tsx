"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Efeito ao transitar pelas seções (pedido do dono em 21/12/2026):
 * o conteúdo sobe devagar e clareia quando entra na tela, uma vez só.
 * Quem pede menos movimento no aparelho vê tudo parado.
 */
export function Surgir({
  children,
  atraso = 0,
  className = "",
}: {
  children: ReactNode;
  atraso?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${atraso}ms` }}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-none motion-reduce:transition-none ${
        visivel
          ? "translate-y-0 opacity-100 blur-0"
          : "translate-y-10 opacity-0 blur-[2px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Efeito parallax (pedido do dono em 21/12/2026): a camada de fundo se move
 * mais devagar que o conteúdo ao rolar. Mexe só no estilo, sem redesenhar a página.
 * Quem pede menos movimento no aparelho vê o fundo parado.
 */
export function Paralaxe({
  children,
  fator = 0.2,
  className = "",
}: {
  children: ReactNode;
  fator?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const pai = el.parentElement;
      if (!pai) return;
      const r = pai.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const distancia = r.top + r.height / 2 - innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-distancia * fator).toFixed(1)}px, 0)`;
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };
    atualizar();
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    return () => {
      removeEventListener("scroll", pedir);
      removeEventListener("resize", pedir);
      cancelAnimationFrame(quadro);
    };
  }, [fator]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
