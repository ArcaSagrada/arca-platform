import Image from "next/image";
import Link from "next/link";
import { INICIO, linksNavegacao } from "./navegacao";

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-arca-azul/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href={INICIO} className="flex items-center gap-2">
          <Image src="/logo.svg" alt="" width={36} height={36} priority />
          <span className="font-serif text-lg font-semibold tracking-wide">Arca Sagrada</span>
        </Link>

        {/* Desktop */}
        <nav aria-label="Principal" className="hidden gap-6 text-sm md:flex">
          {linksNavegacao.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-arca-ouro">
              {l.rotulo}
            </a>
          ))}
        </nav>

        {/* Mobile: <details> funciona sem JavaScript */}
        <details className="group relative md:hidden">
          <summary
            aria-label="Abrir menu"
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md hover:bg-white/10 [&::-webkit-details-marker]:hidden"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path className="group-open:hidden" d="M4 6h16M4 12h16M4 18h16" />
              <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <nav
            aria-label="Menu móvel"
            className="absolute right-0 mt-2 flex w-56 flex-col rounded-lg bg-arca-azul-escuro p-2 shadow-xl"
          >
            {linksNavegacao.map((l) => (
              <a key={l.href} href={l.href} className="rounded-md px-3 py-2 hover:bg-white/10">
                {l.rotulo}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
