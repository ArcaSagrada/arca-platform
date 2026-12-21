import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display, Space_Grotesk } from "next/font/google";
import { igreja } from "@arca/shared";
import { RegistrarServiceWorker } from "@/components/registrar-sw";
import "./globals.css";

// Mesmas fontes do Orai por Nós (decisão do dono, 20/12/2026); a paleta continua a da Arca Sagrada.
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
// Números (porcentagem e horários)
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arcasagrada.org"),
  title: { default: igreja.nome, template: `%s | ${igreja.nome}` },
  description: `${igreja.slogan}.`,
  applicationName: igreja.nome,
  appleWebApp: {
    capable: true,
    title: "Arca Sagrada",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: igreja.nome,
    title: igreja.nome,
    description: igreja.slogan,
  },
};

export const viewport: Viewport = {
  themeColor: "#170605",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${playfair.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
