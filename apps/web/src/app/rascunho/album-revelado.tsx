"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FOTOS } from "./carrossel-abertura";

/**
 * Álbum do rodapé: três fotos impressas que se revelam como nas câmeras instantâneas (pedidos do dono em 26/12/2026).
 * O papel começa escuro, surgem vultos em tom de terra e as cores chegam por último. Primeiro as três, cada uma no seu
 * tempo e só uma vez por carregamento da página; depois, uma de cada vez, a foto dá lugar a outra com o mesmo efeito, sem repetir as que estão à mostra.
 * As fotos vêm da lista e dos arquivos do carrossel da abertura, já com o rosto das crianças embaçado; as da régua de
 * comunicação (Santa Ceia, Escola Dominical e Adoração) ficam de fora. Funciona também com "Reduzir Movimento".
 */
const QUADROS = [
  {
    primeira: "coral",
    lugar: "left-0 top-6 -rotate-6 w-[56%]",
    espera: 1300,
    duracao: 6000,
  },
  {
    primeira: "familia-reunida",
    lugar: "right-0 top-0 rotate-[5deg] w-[56%]",
    espera: 2300,
    duracao: 7500,
  },
  {
    primeira: "igreja-reunida",
    lugar: "left-[17%] bottom-0 -rotate-1 w-[66%]",
    espera: 500,
    duracao: 5000,
  },
];
/** Ordem das trocas: direita, frente, esquerda. */
const VEZ = [1, 2, 0];
/** Descanso entre uma troca e a próxima. */
const DESCANSO_MS = 2500;
/** Tempo para o papel escuro cobrir a foto antiga. */
const PAPEL_MS = 900;

const normais = FOTOS.filter((f) => !f.regua);
const posicaoDe = (arquivo: string) =>
  normais.find((f) => f.arquivo === arquivo)?.posicao;

const REVELACAO: Keyframe[] = [
  {
    opacity: 0,
    filter: "sepia(1) contrast(0.5) brightness(0.55) blur(5px)",
  },
  {
    offset: 0.3,
    opacity: 0.4,
    filter: "sepia(1) contrast(0.6) brightness(0.7) blur(3px)",
  },
  {
    offset: 0.65,
    opacity: 0.85,
    filter: "sepia(0.8) contrast(0.8) brightness(0.95) blur(0.8px)",
  },
  {
    opacity: 1,
    filter: "sepia(0.18) contrast(1) brightness(1) blur(0px)",
  },
];

export function AlbumRevelado() {
  const raiz = useRef<HTMLDivElement>(null);
  /** Em cada quadro, a foto à mostra e, durante a troca, a nova por cima. */
  const [pilhas, setPilhas] = useState(() => QUADROS.map((q) => [q.primeira]));
  const mostrando = useRef(QUADROS.map((q) => q.primeira));
  const fila = useRef(
    normais
      .map((f) => f.arquivo)
      .filter((a) => !QUADROS.some((q) => q.primeira === a)),
  );
  const vez = useRef(0);
  /** A revelação das três juntas acontece uma vez só, na primeira vez em que o álbum aparece depois de abrir a página. */
  const [abertura, setAbertura] = useState(true);
  const jaAbriu = useRef(false);

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    let rodada = 0;
    let animacoes: Animation[] = [];

    const papelDe = (i: number) =>
      el.querySelector<HTMLElement>(
        `[data-quadro="${i}"] [data-foto="${mostrando.current[i]}"]`,
      );
    const revelar = (i: number, espera: number) => {
      const foto = papelDe(i)?.firstElementChild;
      if (!foto) return Promise.resolve();
      const a = foto.animate(REVELACAO, {
        delay: espera,
        duration: QUADROS[i].duracao,
        easing: "ease-in-out",
        fill: "both",
      });
      animacoes.push(a);
      return a.finished;
    };

    const rodar = async () => {
      const minha = ++rodada;
      const parou = () => minha !== rodada;
      if (!jaAbriu.current) {
        jaAbriu.current = true;
        await Promise.all(QUADROS.map((q, i) => revelar(i, q.espera)));
        if (parou()) return;
        setAbertura(false);
      }
      while (!parou()) {
        const i = VEZ[vez.current % VEZ.length];
        const nova = fila.current.shift();
        if (!nova) return;
        vez.current++;
        fila.current.push(mostrando.current[i]);
        mostrando.current[i] = nova;
        // a foto nova já entra escondida, para baixar durante o descanso
        setPilhas((p) => p.map((q, n) => (n === i ? [...q, nova] : q)));
        await new Promise((r) => setTimeout(r, DESCANSO_MS));
        if (parou()) return;
        const papel = papelDe(i);
        await papel
          ?.querySelector("img")
          ?.decode()
          .catch(() => {});
        if (parou() || !papel) return;
        // larga as animações das fotos que já saíram
        animacoes = animacoes.filter(
          (a) => (a.effect as KeyframeEffect).target?.isConnected,
        );
        animacoes.push(
          papel.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: PAPEL_MS,
            easing: "ease-in-out",
            fill: "both",
          }),
        );
        await revelar(i, PAPEL_MS);
        if (parou()) return;
        setPilhas((p) => p.map((q, n) => (n === i ? [nova] : q)));
      }
    };
    const parar = () => {
      rodada++;
      animacoes.forEach((a) => a.cancel());
      animacoes = [];
      setAbertura(false);
      setPilhas(mostrando.current.map((a) => [a]));
    };

    let rodando = false;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && rodando) {
          rodando = false;
          parar();
        } else if (e.intersectionRatio >= 0.4 && !rodando) {
          rodando = true;
          // cancelar uma animação interrompe a espera por ela: é a saída normal
          rodar().catch(() => {});
        }
      },
      { threshold: [0, 0.4] },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      rodada++;
      animacoes.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div ref={raiz} className="absolute inset-0">
      {QUADROS.map((q, i) => (
        <div
          key={q.primeira}
          data-quadro={i}
          className={`absolute rounded-sm bg-white p-2 pb-7 shadow-[0_16px_34px_-12px_rgba(84,26,21,0.55)] md:p-3 md:pb-10 ${q.lugar}`}
        >
          <div className="relative aspect-[4/3] overflow-clip">
            {pilhas[i].map((arquivo, n) => (
              <div
                key={arquivo}
                data-foto={arquivo}
                className={`absolute inset-0 bg-[linear-gradient(160deg,#4a3a30_0%,#2c211c_60%,#3b2c22_100%)] ${n ? "opacity-0" : ""}`}
              >
                <div
                  className={`absolute inset-0 ${abertura || n ? "opacity-0" : "sepia-[0.18]"}`}
                >
                  <Image
                    src={`/fotos/abertura/${arquivo}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 340px, 60vw"
                    loading={n ? "eager" : "lazy"}
                    className="object-cover"
                    style={{ objectPosition: posicaoDe(arquivo) }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
