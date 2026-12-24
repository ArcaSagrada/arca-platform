"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

/** Tempo que a esfera leva para trazer o cartão seguinte ao meio. Ela gira sem parar, sempre no mesmo passo. */
const PASSO_S = 11;
/** Quanto ela apressa, aos poucos, ao passar pelo lugar vazio (para a tela do celular não ficar vazia muito tempo). */
const PRESSA_NO_VAZIO = 2;
/** Lugares vazios entre o último e o primeiro cartão (pedido do dono em 24/12/2026). */
const VAGOS = 1;
/** Espaço entre os cartões, em pixels. */
const VAO = 20;
/** Os cartões (e os lugares vazios) dão a volta duas vezes na esfera: assim há sempre vizinhos à vista. */
const COPIAS = [0, 1];

/**
 * Esfera (pedido do dono em 24/12/2026: "quero o carrossel com o efeito de esfera"): os cartões ficam na superfície
 * de um globo que gira sozinho, contínuo e sem trancos.
 * Os dos lados viram, diminuem e somem atrás do globo.
 * - o cartão do meio recebe data-vez, e o desenho dele acende;
 * - cada cartão recebe em --longe a distância até o meio, para o degradê passar de um para o outro,
 *   e em --destaque o quanto ele já está no meio (0 a 1), para crescer e diminuir aos poucos;
 * - entre o último e o primeiro há um lugar vazio;
 * - com o mouse em cima do cartão do meio, ela freia, para dar tempo de ler;
 * - dá para girar com o dedo ou com o mouse, para os dois lados; ao soltar, desliza e volta ao passo normal;
 * - fora da tela, não gasta nada;
 * - com "Reduzir Movimento" ligado, não gira sozinha, mas continua dando para girar com o dedo.
 */
export function Esfera({
  rotulo,
  children,
}: {
  rotulo: string;
  children: ReactNode;
}) {
  const caixa = useRef<HTMLDivElement>(null);
  const trilho = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const cx = caixa.current;
    const tr = trilho.current;
    if (!cx || !tr) return;
    const temMouse = window.matchMedia("(hover: hover)");
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    const itens = [...tr.children] as HTMLElement[];
    const cartoes = itens.length / COPIAS.length;
    const volta = cartoes + VAGOS;
    const angulo = (2 * Math.PI) / (volta * COPIAS.length);
    const resto = (n: number) => ((n % volta) + volta) % volta;
    let pos = 0; // lugar que está no meio da tela (0 = primeiro cartão)
    let impulso = 0; // velocidade do puxão, em lugares por segundo
    let andando = 0; // 0 parada, 1 no passo normal (muda aos poucos, sem tranco)
    let puxando: { id: number; x: number; t: number } | null = null;
    let quadro = 0;
    let antes = 0;

    const larguraDoLugar = () => itens[0].offsetWidth + VAO;
    const desenhar = () => {
      const raio = larguraDoLugar() / 2 / Math.tan(angulo / 2);
      const meio = Math.round(pos);
      itens.forEach((li, i) => {
        const copia = Math.floor(i / cartoes);
        const lugar = copia * volta + (i % cartoes);
        const a = (lugar - pos) * angulo;
        const frente = Math.cos(a); // 1 de frente, 0 na borda, negativo atrás
        const visivel = Math.max(0, Math.min(1, (frente - 0.4) / 0.3));
        li.style.visibility = visivel ? "visible" : "hidden";
        li.toggleAttribute(
          "data-vez",
          (lugar - meio) % (volta * COPIAS.length) === 0,
        );
        if (!visivel) return;
        // distância até o meio da tela, em lugares (negativa à esquerda): é por ela que a cor passa de um para o outro
        const total = volta * COPIAS.length;
        const direto = lugar - pos;
        const longe = direto - Math.round(direto / total) * total;
        li.style.setProperty("--longe", longe.toFixed(4));
        // 1 no meio da tela, 0 a um lugar dali: o cartão cresce e diminui aos poucos, junto com o giro
        const perto = Math.max(0, 1 - Math.abs(longe));
        li.style.setProperty(
          "--destaque",
          (perto * perto * (3 - 2 * perto)).toFixed(4),
        );
        li.style.opacity = visivel.toFixed(3);
        li.style.zIndex = String(Math.round(frente * 100));
        // a esfera também se fecha em cima e embaixo: por isso os cartões diminuem perto da borda
        li.style.transform = `translate3d(${(raio * Math.sin(a)).toFixed(2)}px, 0, ${(raio * (frente - 1)).toFixed(2)}px) rotateY(${a.toFixed(4)}rad) scale(${(0.78 + 0.22 * frente).toFixed(4)})`;
      });
    };
    /** De 1 (sobre os cartões) até 1 + PRESSA_NO_VAZIO (no meio do lugar vazio), subindo e descendo suave. */
    const pressa = () => {
      const noVazio = (resto(pos) - (cartoes - 1)) / (VAGOS + 1);
      return noVazio > 0
        ? 1 + PRESSA_NO_VAZIO * Math.sin(noVazio * Math.PI) ** 2
        : 1;
    };
    const passo = (agora: number) => {
      const dt = Math.min(0.05, (agora - antes) / 1000);
      antes = agora;
      if (!puxando) {
        const lendo =
          temMouse.matches && cx.querySelector("[data-vez]:hover") !== null;
        const alvo = lendo || semMovimento.matches ? 0 : 1;
        andando += (alvo - andando) * Math.min(1, dt * 3);
        impulso *= Math.exp(-dt * 2.5);
        pos += ((andando * pressa()) / PASSO_S + impulso) * dt;
        pos %= volta * COPIAS.length;
        desenhar();
      }
      quadro = requestAnimationFrame(passo);
    };
    const visivel = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(quadro);
      if (!e.isIntersecting) return;
      antes = performance.now();
      quadro = requestAnimationFrame(passo);
    });
    visivel.observe(cx);

    const pegar = (e: PointerEvent) => {
      if (puxando || e.button !== 0) return;
      puxando = { id: e.pointerId, x: e.clientX, t: e.timeStamp };
      impulso = 0;
      if (e.pointerType === "mouse") cx.setPointerCapture(e.pointerId);
    };
    const puxar = (e: PointerEvent) => {
      if (!puxando || e.pointerId !== puxando.id) return;
      const dx = (puxando.x - e.clientX) / larguraDoLugar();
      const dt = Math.max(1, e.timeStamp - puxando.t) / 1000;
      impulso = impulso * 0.6 + (dx / dt) * 0.4;
      puxando = { id: e.pointerId, x: e.clientX, t: e.timeStamp };
      pos += dx;
      desenhar();
    };
    const soltar = (e: PointerEvent) => {
      if (!puxando || e.pointerId !== puxando.id) return;
      // parou o dedo antes de soltar: não desliza
      if (e.timeStamp - puxando.t > 80) impulso = 0;
      impulso = Math.max(-4, Math.min(4, impulso));
      puxando = null;
    };
    cx.addEventListener("pointerdown", pegar);
    window.addEventListener("pointermove", puxar);
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
    return () => {
      cancelAnimationFrame(quadro);
      visivel.disconnect();
      cx.removeEventListener("pointerdown", pegar);
      window.removeEventListener("pointermove", puxar);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
    };
  }, []);

  return (
    <div
      ref={caixa}
      role="group"
      aria-label={rotulo}
      className="grid cursor-grab touch-pan-y justify-items-center overflow-hidden pt-14 pb-28 -mb-14 select-none [perspective:1400px] active:cursor-grabbing"
    >
      {/* todos no mesmo lugar: a altura é a do maior, e cada um vai para o seu ponto da esfera */}
      <ul ref={trilho} className="contents">
        {COPIAS.flatMap((copia) =>
          Children.map(children, (cartao, i) => (
            <li
              key={`${copia}-${i}`}
              aria-hidden={copia > 0 || undefined}
              className="invisible w-[16.5rem] [grid-area:1/1] will-change-transform md:w-[17.5rem]"
            >
              {cartao}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
