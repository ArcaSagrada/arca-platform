import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { igreja } from "@arca/shared";
import { DIAS, endereco, hora, MAPA_URL } from "../../rascunho/dados";
import { CONVITES, LINK_CURTO, VERSAO_DO_CARTAO } from "../convites";

/** Página que abre quando a pessoa toca no convite recebido pelo WhatsApp. */

// só se chega aqui por um link de fora, e as páginas já saem prontas na publicação
export const instant = false;

export function generateStaticParams() {
  return CONVITES.map((c) => ({ culto: c.slug }));
}

async function buscar(params: PageProps<"/convite/[culto]">["params"]) {
  const { culto } = await params;
  const convite = CONVITES.find((c) => c.slug === culto);
  if (!convite) notFound();
  const dia =
    convite.quando ||
    (convite.dia === 0 ? DIAS[0] : `${DIAS[convite.dia]}-feira`);
  return {
    ...convite,
    dia,
    horario: `das ${hora(convite.inicio)} às ${hora(convite.fim)}`,
    imagem: `/convite/${convite.slug}.jpg?v=${VERSAO_DO_CARTAO}`,
  };
}

export async function generateMetadata({
  params,
}: PageProps<"/convite/[culto]">): Promise<Metadata> {
  const c = await buscar(params);
  const title = `Você é nosso convidado! | ${igreja.nome}`;
  const description = `${c.nome}: ${c.dia}, ${c.horario}. Traga quem você ama!`;
  const url = `/${LINK_CURTO[c.slug]}`;
  return {
    title: { absolute: title },
    description,
    robots: { index: false },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: igreja.nome,
      url,
      title,
      description,
      images: [
        {
          url: c.imagem,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: `Convite: ${c.nome}, ${c.dia}, ${c.horario}`,
        },
      ],
    },
    twitter: { card: "summary_large_image", images: [c.imagem] },
  };
}

export default async function Convite({
  params,
}: PageProps<"/convite/[culto]">) {
  const c = await buscar(params);
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_0%,#8a3027_0%,#74241e_40%,#571814_100%)] px-5 py-10 text-arca-creme">
      <div className="w-full max-w-2xl">
        <Image
          src={c.imagem}
          alt={`${c.frase.join(" ")} ${c.nome}, ${c.dia}, ${c.horario}`}
          width={1200}
          height={630}
          priority
          // a imagem já é leve; direto do arquivo, um desenho novo aparece na hora
          unoptimized
          className="h-auto w-full rounded-2xl shadow-2xl ring-1 ring-arca-mostarda/40"
        />
        <div className="mt-8 text-center">
          <h1 className="font-display text-3xl text-[#f3d27a] italic md:text-4xl">
            Você é nosso convidado!
          </h1>
          <p className="mt-4 text-lg font-semibold">{c.nome}</p>
          {c.detalhe && <p className="text-arca-creme/75">{c.detalhe}</p>}
          <p className="mt-1 font-(family-name:--font-numero) text-arca-mostarda">
            {c.dia}, {c.horario}
          </p>
          <p className="mt-4 text-arca-creme/85">
            {endereco.linha1}
            <br />
            {endereco.linha2}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={MAPA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-arca-mostarda px-7 py-3 font-semibold text-[#2b0c0a] transition hover:brightness-110"
            >
              Como chegar
            </a>
            <Link
              href="/"
              className="rounded-full bg-[#2b0c0a]/45 px-7 py-3 font-semibold text-[#f3d27a] transition hover:bg-[#2b0c0a]/65"
            >
              Conhecer a igreja
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
