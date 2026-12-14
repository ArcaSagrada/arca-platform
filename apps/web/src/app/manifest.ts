import type { MetadataRoute } from "next";
import { cores, igreja } from "@arca/shared";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: igreja.nome,
    short_name: "Arca Sagrada",
    description: igreja.slogan,
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: cores.fundo,
    theme_color: cores.primaria,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
