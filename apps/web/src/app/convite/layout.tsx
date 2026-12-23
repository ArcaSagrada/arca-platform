import type { CSSProperties } from "react";
import { DM_Sans, Playfair_Display, Space_Grotesk } from "next/font/google";

// As fontes do convite valem só aqui: as outras páginas do site não mudam.
const dmSans = DM_Sans({ subsets: ["latin"] });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
});
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500"] });

export default function LayoutConvite({ children }: LayoutProps<"/convite">) {
  return (
    <div
      className={`${dmSans.className} flex flex-1 flex-col`}
      style={
        {
          "--font-display": playfair.style.fontFamily,
          "--font-numero": spaceGrotesk.style.fontFamily,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
