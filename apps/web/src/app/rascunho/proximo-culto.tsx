"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cultos, DIAS, hora, SANTA_CEIA } from "./dados";

type Proximo = { quando: string; nome: string; agora: boolean };

/** Data/hora atual no fuso de São Paulo. */
function agoraSP() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const v = (t: string) => Number(partes.find((p) => p.type === t)?.value);
  return new Date(Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute")));
}

const minutos = (h: string) => {
  const [hh, mm] = h.split(":").map(Number);
  return hh * 60 + mm;
};

function calcular(): Proximo | null {
  const agora = agoraSP();
  const minAgora = agora.getUTCHours() * 60 + agora.getUTCMinutes();
  for (let d = 0; d < 8; d++) {
    const data = new Date(agora.getTime() + d * 86400000);
    const dia = data.getUTCDay();
    const segundoDomingo = dia === 0 && data.getUTCDate() >= 8 && data.getUTCDate() <= 14;
    const doDia = cultos
      .filter((c) => c.dia === dia)
      .sort((a, b) => minutos(a.inicio) - minutos(b.inicio));
    for (const c of doDia) {
      if (d === 0 && minutos(c.fim) <= minAgora) continue;
      const nome = segundoDomingo && c.inicio === SANTA_CEIA.inicio ? SANTA_CEIA.nome : c.nome;
      const emAndamento = d === 0 && minutos(c.inicio) <= minAgora;
      const rotuloDia = d === 0 ? "Hoje" : d === 1 ? "Amanhã" : DIAS[dia];
      return {
        quando: emAndamento
          ? `Agora, até ${hora(c.fim)}`
          : `${rotuloDia}, às ${hora(c.inicio)}`,
        nome,
        agora: emAndamento,
      };
    }
  }
  return null;
}

/** Para conferir fora do horário: /rascunho?culto=agora simula culto acontecendo. */
function simulandoCulto() {
  return new URLSearchParams(window.location.search).get("culto") === "agora";
}

function useProximoCulto() {
  const [proximo, setProximo] = useState<Proximo | null>(null);

  useEffect(() => {
    const atualizar = () => {
      const p = calcular();
      setProximo(simulandoCulto() && p ? { ...p, agora: true, quando: "Agora" } : p);
    };
    atualizar();
    const id = setInterval(atualizar, 60_000);
    return () => clearInterval(id);
  }, []);

  return proximo;
}

/**
 * Fundo da abertura na hora do culto: foto da Bíblia com degradê
 * do transparente (esquerda) para o bordô (direita).
 */
export function FundoCulto() {
  const proximo = useProximoCulto();
  return (
    <div
      aria-hidden
      className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${proximo?.agora ? "opacity-100" : "opacity-0"}`}
    >
      {/* Foto: Aaron Burden, Unsplash (Licença Unsplash) */}
      <Image
        src="/fotos/biblia-aberta.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[30%_60%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#541a15]/75 to-[#2b0c0a]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2b0c0a] via-transparent to-[#2b0c0a]/40" />
    </div>
  );
}

export function ProximoCulto() {
  const proximo = useProximoCulto();

  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-arca-mostarda/30 bg-[#95352c]/30 px-5 py-4 text-center backdrop-blur-sm">
      <p className="font-display text-[0.7rem] font-bold tracking-[0.25em] text-arca-mostarda uppercase">
        {proximo?.agora ? "Culto acontecendo" : "Próximo culto"}
      </p>
      <p className="mt-1 min-h-[1.75rem] font-elegante text-2xl font-semibold text-arca-creme">
        {proximo ? proximo.nome : " "}
      </p>
      <p className="min-h-5 text-sm text-arca-creme/75">{proximo ? proximo.quando : " "}</p>
    </div>
  );
}
