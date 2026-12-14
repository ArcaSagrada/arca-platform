import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { cores, igreja } from "@arca/shared";
import { Cabecalho } from "@/components/cabecalho";
import { Rodape } from "@/components/rodape";
import { RegistrarServiceWorker } from "@/components/registrar-sw";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: igreja.nome, template: `%s | ${igreja.nome}` },
  description: `${igreja.slogan}. Conheça nossos cultos, ministérios e eventos.`,
  applicationName: igreja.nome,
  appleWebApp: { capable: true, title: "Arca Sagrada", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: igreja.nome,
    title: igreja.nome,
    description: igreja.slogan,
  },
};

export const viewport: Viewport = {
  themeColor: cores.primaria,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Cabecalho />
        <main className="flex-1">{children}</main>
        <Rodape />
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
