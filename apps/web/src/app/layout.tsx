import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Inter,
  Playfair_Display,
} from "next/font/google";
import { igreja } from "@arca/shared";
import { RegistrarServiceWorker } from "@/components/registrar-sw";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "700"],
});
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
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
  icons: { apple: "/icons/apple-touch-icon.png" },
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
      className={`${inter.variable} ${playfair.variable} ${cinzel.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
