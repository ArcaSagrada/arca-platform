import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // em desenvolvimento, deixa abrir o rascunho pelo celular na mesma rede Wi-Fi (só vale no npm run dev)
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  // Pacote do monorepo distribuído como TypeScript puro
  transpilePackages: ["@arca/shared"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // endereços curtos dos convites (ver LINK_CURTO em src/app/convite/convites.ts)
  async rewrites() {
    return [
      { source: "/quarta", destination: "/convite/quarta-tarde" },
      { source: "/quinta", destination: "/convite/quinta-noite" },
      {
        source:
          "/:culto(terca-manha|terca-noite|quarta-noite|domingo-manha|domingo-noite|santa-ceia)",
        destination: "/convite/:culto",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
};

export default nextConfig;
