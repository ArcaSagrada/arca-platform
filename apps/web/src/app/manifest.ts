import type { MetadataRoute } from "next";
import { igreja } from "@arca/shared";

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
    background_color: "#170605",
    theme_color: "#170605",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
