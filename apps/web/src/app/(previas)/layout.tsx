import type { ReactNode } from "react";
import { DM_Sans, Playfair_Display, Space_Grotesk } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"] });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
});

/**
 * Visual novo só nas prévias: as fontes e o dourado do site novo valem enquanto uma prévia está aberta, e a página
 * "em construção" e os convites continuam como estão. Fica no html porque o menu lateral é desenhado fora da página.
 */
const VISUAL_NOVO = `
html:has(.site-novo) {
  --font-sans: ${dmSans.style.fontFamily};
  --font-serif: ${playfair.style.fontFamily};
  --font-display: ${playfair.style.fontFamily};
  --font-elegante: ${playfair.style.fontFamily};
  --font-numero: ${spaceGrotesk.style.fontFamily};
}
html:has(.site-novo) .texto-ouro { background: none; color: var(--color-arca-mostarda); }
`;

export default function LayoutDasPrevias({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="site-novo">
      <style dangerouslySetInnerHTML={{ __html: VISUAL_NOVO }} />
      {children}
    </div>
  );
}
