"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useFotoDaCeia } from "./carrossel-abertura";
import { dataDaProximaCeia, useProximoCulto } from "./proximo-culto";
import { avisarFraseMontada, useFraseMontada } from "./frase-montada";
import { VEU_DA_ENTRADA } from "./veu-da-entrada";
import { DIAS, hora, SANTA_CEIA } from "./dados";

type Culto = NonNullable<ReturnType<typeof useProximoCulto>>;
type Fase = "grande" | "viagem" | "pequeno";

/** Quanto tempo o texto fica grande no canto superior esquerdo (ms). */
const TEMPO_GRANDE = 7000;

// Linha do tempo da viagem das letras (ms)
const JUNTAR = 1000; // as letras saem da frase e formam a esfera
const ATRASO = 300; // cada letra sai/chega com um pequeno atraso diferente
const VIAJAR_INICIO = 800; // a esfera começa a andar
const VIAJAR_FIM = 2500; // a esfera chega ao canto inferior direito
const ENCAIXAR = 1000; // as letras saem da esfera e se encaixam na frase
const TOTAL = VIAJAR_FIM + ENCAIXAR + ATRASO;

/**
 * Título que desce de baixo da barra do menu (a seção corta o que está acima dela)
 * logo depois que a frase se monta no canto inferior direito.
 */
export function TituloQueDesce({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const montada = useFraseMontada();
  const culto = useProximoCulto();
  // Na hora do culto a abertura é estática: o título aparece direto, sem descer.
  const estatico = culto?.agora ?? false;
  const visivel = estatico || montada;
  return (
    <div
      aria-hidden={!visivel || undefined}
      className={`${className} ${estatico ? "" : "transition-transform duration-[4000ms] ease-[cubic-bezier(0.33,0,0.2,1)]"} ${visivel ? "translate-y-0" : "-translate-y-[calc(100%+10rem)]"}`}
    >
      {children}
    </div>
  );
}

/** Fora do culto o título fica centralizado; na hora do culto, um pouco à direita (por causa da foto). */
export function TituloDeslocadoNoCulto({ children }: { children: ReactNode }) {
  const emCulto = useProximoCulto()?.agora ?? false;
  return (
    <div className={emCulto ? "translate-x-5 md:translate-x-32" : ""}>
      {children}
    </div>
  );
}

/**
 * Descrição do culto (próximo culto, ou o culto ao vivo) na abertura.
 * Fica solta na seção, por isso a seção precisa ser `relative`.
 */
export function DescricaoCultoAnimada() {
  const culto = useProximoCulto();
  if (!culto) return null;
  // key: se o culto mudar (começou ou terminou), a animação recomeça
  return (
    <DescricaoCulto key={culto.nome + String(culto.agora)} culto={culto} />
  );
}

/** Texto com cada letra numa caixinha (para a animação), lido normalmente por leitores de tela. */
function Letras({ texto }: { texto: string }) {
  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden>
        {[...texto].map((c, i) => (
          <span key={i} data-letra>
            {c}
          </span>
        ))}
      </span>
    </>
  );
}

const suave = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const mistura = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Entra grande no canto superior esquerdo, com o mesmo efeito da abertura do
 * Orai por Nós. Depois de alguns segundos, as letras se soltam, giram e se
 * embaralham numa esfera que viaja até o canto inferior direito; ao chegar,
 * cada letra se encaixa no seu lugar na frase pequena, acima da rádio.
 */
function DescricaoCulto({ culto }: { culto: Culto }) {
  // Na hora do culto a abertura é estática: a frase já começa pequena no canto, sem efeitos.
  const [fase, setFase] = useState<Fase>(culto.agora ? "pequeno" : "grande");
  const caixa = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const inicio = useRef<{
    rects: DOMRect[];
    estilos: CSSStyleDeclaration[];
  } | null>(null);

  useEffect(() => {
    if (culto.agora) return;
    // Decisão do dono: o efeito roda mesmo com "Reduzir Movimento" ligado no aparelho.
    const id = setTimeout(() => {
      // guarda onde cada letra está no texto grande
      const letras = [
        ...(caixa.current?.querySelectorAll<HTMLElement>("[data-letra]") ?? []),
      ];
      inicio.current = {
        rects: letras.map((l) => l.getBoundingClientRect()),
        estilos: letras.map((l) => {
          const s = getComputedStyle(l);
          // cópia dos valores (o objeto do navegador muda junto com o elemento)
          const copia = {} as Record<string, string>;
          for (const k of [
            "fontFamily",
            "fontStyle",
            "fontWeight",
            "fontSize",
            "textTransform",
            "color",
          ])
            copia[k] = s[k as keyof CSSStyleDeclaration] as string;
          return copia as unknown as CSSStyleDeclaration;
        }),
      };
      setFase("viagem");
    }, TEMPO_GRANDE);
    return () => clearTimeout(id);
  }, [culto.agora]);

  // Viagem: o texto pequeno já está no lugar (invisível); as letras voam do grande até ele.
  useLayoutEffect(() => {
    if (fase !== "viagem") return;
    const el = caixa.current;
    const cena = palco.current;
    const de = inicio.current;
    if (!el || !cena || !de) return;

    const base = cena.getBoundingClientRect();
    const destinos = [...el.querySelectorAll<HTMLElement>("[data-letra]")].map(
      (l) => ({
        rect: l.getBoundingClientRect(),
        tamanho: parseFloat(getComputedStyle(l).fontSize),
      }),
    );
    const n = destinos.length;

    // centro e raio da esfera no começo e no fim
    const centro = (rs: DOMRect[]) => {
      const x0 = Math.min(...rs.map((r) => r.left));
      const x1 = Math.max(...rs.map((r) => r.right));
      const y0 = Math.min(...rs.map((r) => r.top));
      const y1 = Math.max(...rs.map((r) => r.bottom));
      return {
        x: (x0 + x1) / 2 - base.left,
        y: (y0 + y1) / 2 - base.top,
        l: x1 - x0,
        a: y1 - y0,
      };
    };
    const c0 = centro(de.rects);
    const c1 = centro(destinos.map((d) => d.rect));
    const r0 = Math.min(Math.max(c0.a * 0.55, 70), 170);
    const r1 = Math.min(Math.max(c1.a * 0.7, 34), 60);

    // cada letra: ponto na esfera (espiral de Fibonacci), giro e atraso próprios
    const letras = de.rects.map((r, i) => {
      const s = de.estilos[i];
      const span = document.createElement("span");
      span.textContent = (
        el.querySelectorAll<HTMLElement>("[data-letra]")[i]?.textContent ?? ""
      ).trim();
      const cor = s.color === "rgba(0, 0, 0, 0)" ? "#f3d27a" : s.color;
      Object.assign(span.style, {
        position: "absolute",
        left: "0px",
        top: "0px",
        width: `${r.width}px`,
        height: `${r.height}px`,
        lineHeight: `${r.height}px`,
        textAlign: "center",
        fontFamily: s.fontFamily,
        fontStyle: s.fontStyle,
        fontWeight: s.fontWeight,
        fontSize: s.fontSize,
        textTransform: s.textTransform,
        color: cor,
        textShadow:
          "0 2px 10px rgba(20,5,4,0.9), 0 0 6px rgba(243,210,122,0.35)",
        willChange: "transform, opacity",
      });
      cena.appendChild(span);
      const y = 1 - (2 * (i + 0.5)) / n;
      const raio = Math.sqrt(1 - y * y);
      const ang = i * 2.399963; // ângulo de ouro
      return {
        span,
        w: r.width,
        h: r.height,
        x0: r.left + r.width / 2 - base.left,
        y0: r.top + r.height / 2 - base.top,
        x1: destinos[i]
          ? destinos[i].rect.left + destinos[i].rect.width / 2 - base.left
          : c1.x,
        y1: destinos[i]
          ? destinos[i].rect.top + destinos[i].rect.height / 2 - base.top
          : c1.y,
        escalaFinal: destinos[i]
          ? destinos[i].tamanho / parseFloat(s.fontSize)
          : 0.4,
        esfera: { x: raio * Math.cos(ang), y, z: raio * Math.sin(ang) },
        giro: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.35),
        atraso: Math.random() * ATRASO,
      };
    });

    let quadro = 0;
    const t0 = performance.now();
    const desenhar = (agora: number) => {
      const t = agora - t0;
      const andar = suave((t - VIAJAR_INICIO) / (VIAJAR_FIM - VIAJAR_INICIO));
      const cx = mistura(c0.x, c1.x, andar);
      const cy = mistura(c0.y, c1.y, andar);
      const r = mistura(r0, r1, andar);
      // a esfera gira em dois eixos
      const a = t * 0.0032;
      const inc = 0.45 + Math.sin(t * 0.0011) * 0.25;
      const ca = Math.cos(a),
        sa = Math.sin(a),
        ci = Math.cos(inc),
        si = Math.sin(inc);

      for (const l of letras) {
        const entrar = suave((t - l.atraso) / JUNTAR);
        const sair = suave((t - VIAJAR_FIM - l.atraso) / ENCAIXAR);
        // posição na esfera girando
        const x1 = l.esfera.x * ca + l.esfera.z * sa;
        const z1 = -l.esfera.x * sa + l.esfera.z * ca;
        const y2 = l.esfera.y * ci - z1 * si;
        const z2 = l.esfera.y * si + z1 * ci;
        const ex = cx + x1 * r;
        const ey = cy + y2 * r;
        const profundo = (z2 + 1) / 2; // 0 = atrás, 1 = na frente
        const naEsfera = entrar * (1 - sair);
        const x = mistura(mistura(l.x0, ex, entrar), l.x1, sair);
        const y = mistura(mistura(l.y0, ey, entrar), l.y1, sair);
        const escala =
          mistura(1, l.escalaFinal, suave(t / (VIAJAR_FIM + ENCAIXAR * 0.6))) *
          mistura(1, 0.65 + 0.55 * profundo, naEsfera);
        const giro = l.giro * t * naEsfera;
        l.span.style.opacity = String(
          mistura(1, 0.35 + 0.65 * profundo, naEsfera),
        );
        l.span.style.zIndex = String(Math.round(profundo * 100));
        // giro de lado feito em 2D (estreitar a letra), porque o Safari do iPhone
        // não mostra as letras com giro 3D
        const lado = Math.cos(giro * 1.6);
        const ladoX = Math.sign(lado || 1) * Math.max(Math.abs(lado), 0.08);
        l.span.style.transform = `translate(${x - l.w / 2}px, ${y - l.h / 2}px) scale(${escala}) rotate(${giro}rad) scaleX(${ladoX})`;
      }
      if (t < TOTAL) quadro = requestAnimationFrame(desenhar);
      else {
        setFase("pequeno");
        avisarFraseMontada();
      }
    };
    quadro = requestAnimationFrame(desenhar);

    return () => {
      cancelAnimationFrame(quadro);
      letras.forEach((l) => l.span.remove());
    };
  }, [fase]);

  const grande = fase === "grande";
  // com a foto da Santa Ceia na tela, este canto mostra sempre o dia e o horário dela (pedido do dono em 24/12/2026)
  const naFotoDaCeia = useFotoDaCeia() && fase === "pequeno" && !culto.agora;
  const ceiaAoVivo = culto.agora && culto.nome === SANTA_CEIA.nome;
  const t = (g: string, p: string) => (grande ? g : p);

  return (
    <>
      <style>{`
        @keyframes descricao-culto-zoom {
          from { opacity: 0; transform: scale(0.72); }
          to { opacity: 1; transform: scale(1); }
        }
        .descricao-culto-entrada {
          transform-origin: right bottom;
          animation: descricao-culto-zoom 5000ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

      {/* véu escuro à esquerda enquanto o texto está grande (como no Orai por Nós), some depois */}
      <div
        aria-hidden
        data-veu-da-entrada={grande ? "sim" : "nao"}
        className={`${VEU_DA_ENTRADA} z-[5] ${t("opacity-100", "opacity-0")}`}
      />

      {/* palco das letras voando */}
      <div
        ref={palco}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      />

      {naFotoDaCeia && <DiaDaSantaCeia />}

      <div
        ref={caixa}
        className={`absolute ${grande || culto.agora ? "z-10" : "z-[6]"} [text-shadow:0_2px_10px_rgba(20,5,4,0.9),0_0_2px_rgba(20,5,4,0.8)] ${t(
          `descricao-culto-entrada left-[6.5%] max-w-[min(87vw,46rem)] text-left ${culto.agora ? "top-[42%]" : "top-[20%]"}`,
          "right-4 bottom-[4.5rem] max-w-md pr-2 text-right md:right-6 md:bottom-[5.25rem]",
        )} ${fase === "viagem" ? "opacity-0" : ""}`}
      >
        <div
          aria-hidden={naFotoDaCeia || undefined}
          className={`transition-opacity duration-700 ${naFotoDaCeia ? "opacity-0" : "opacity-100"}`}
        >
          {/* a mesma sombra do dia da Santa Ceia atrás da frase, no carrossel; fica atrás da rádio (z-6) */}
          {fase === "pequeno" && !culto.agora && <SombraDaFrase />}
          {/* rótulo com filete dourado (fora do culto) */}
          {!culto.agora && (
            <p
              className={`flex items-center font-semibold text-arca-mostarda uppercase ${t("mb-5 justify-start gap-3 text-[11px] tracking-[0.25em]", "justify-end gap-2 text-[9px] tracking-[0.3em]")}`}
            >
              <span
                aria-hidden
                className={`h-px bg-gradient-to-r from-transparent to-arca-mostarda ${t("w-16", "w-9")}`}
              />
              <span>
                <Letras texto="Próximo culto" />
              </span>
            </p>
          )}

          {/* data em dourado: fora do culto e, na Santa Ceia, também durante */}
          {(!culto.agora || ceiaAoVivo) && (
            <p
              className={`font-serif font-semibold italic [text-shadow:none] drop-shadow-[0_1px_6px_rgba(20,5,4,0.95)] ${t("text-[clamp(1.5rem,3.2vw,2.75rem)] leading-tight", ceiaAoVivo ? "mb-1 text-lg leading-tight lining-nums md:text-2xl" : "mt-0.5 text-[15px] leading-snug")}`}
            >
              <span className="texto-ouro">
                {/* dia com dois cultos: mostra também o horário do próximo */}
                <Letras
                  texto={`${culto.dia}, ${culto.data}${culto.doisNoDia || ceiaAoVivo ? `, às\u00a0${hora(culto.inicio)}` : ""}`}
                />
              </span>
            </p>
          )}

          {/* nome do culto: grande como o título do Orai por Nós, depois pequeno */}
          <p
            className={`font-serif font-medium text-[#f7e6b5] italic ${t("text-[clamp(2.25rem,5.6vw,5rem)] leading-[1.04] tracking-[-0.03em] text-balance", "text-xl leading-tight")}`}
          >
            <Letras texto={culto.nome} />
          </p>

          {culto.detalhe && (
            <p
              className={`font-serif text-arca-creme/85 italic ${t("mt-4 text-lg", "text-xs")}`}
            >
              <Letras texto={culto.detalhe} />
            </p>
          )}
        </div>
      </div>
    </>
  );
}

/** Sombra vinho atrás da frase do canto: a letra continua legível sobre fotos claras. */
function SombraDaFrase() {
  return (
    <span
      aria-hidden
      className="absolute -inset-x-12 -inset-y-10 -z-10 animate-[sombra-da-frase_1200ms_ease-out_both] bg-[radial-gradient(closest-side,rgba(43,12,10,0.8)_0%,rgba(43,12,10,0.6)_45%,transparent_100%)] md:-inset-x-20 md:-inset-y-14"
    >
      <style>{`@keyframes sombra-da-frase { from { opacity: 0; } }`}</style>
    </span>
  );
}

/** Dia e horário da próxima Santa Ceia, acima da rádio, enquanto a foto dela está no carrossel. */
function DiaDaSantaCeia() {
  return (
    <div className="absolute right-4 bottom-[4.5rem] z-[6] max-w-md animate-[dia-da-ceia_900ms_600ms_ease-out_both] pr-2 text-right [text-shadow:0_2px_10px_rgba(20,5,4,0.9),0_0_2px_rgba(20,5,4,0.8)] md:right-6 md:bottom-[5.25rem]">
      <style>{`@keyframes dia-da-ceia { from { opacity: 0; transform: translateY(6px); } }`}</style>
      <SombraDaFrase />
      <p className="flex items-center justify-end gap-2 text-[10px] font-semibold tracking-[0.3em] text-arca-mostarda uppercase">
        <span
          aria-hidden
          className="h-px w-9 bg-gradient-to-r from-transparent to-arca-mostarda"
        />
        Próxima Santa Ceia
      </p>
      <p className="mt-1 font-serif text-xl leading-tight font-semibold lining-nums md:text-2xl italic drop-shadow-[0_1px_6px_rgba(20,5,4,0.95)] [text-shadow:none]">
        <span className="texto-ouro">
          {DIAS[0]}, {dataDaProximaCeia()}
        </span>
      </p>
      <p className="mb-1.5 font-serif text-2xl leading-none font-bold text-[#f7e6b5] italic lining-nums md:text-3xl">
        às {hora(SANTA_CEIA.inicio)}
      </p>
    </div>
  );
}
