/**
 * Página que contém o site completo.
 * Enquanto a home mostra "Em construção", o site fica em /previa.
 * No lançamento: mova app/(site)/previa/page.tsx para app/(site)/page.tsx,
 * apague app/page.tsx e troque INICIO para "/".
 */
export const INICIO = "/previa";

export const linksNavegacao = [
  { href: `${INICIO}#sobre`, rotulo: "Sobre" },
  { href: `${INICIO}#cultos`, rotulo: "Cultos" },
  { href: `${INICIO}#ministerios`, rotulo: "Ministérios" },
  { href: `${INICIO}#eventos`, rotulo: "Eventos" },
  { href: `${INICIO}#contribua`, rotulo: "Contribua" },
  { href: `${INICIO}#contato`, rotulo: "Contato" },
];
