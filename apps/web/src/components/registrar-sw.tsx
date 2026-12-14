"use client";

import { useEffect } from "react";

/** Registra o service worker (public/sw.js) para o PWA funcionar offline. */
export function RegistrarServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch((erro) => console.error("Falha ao registrar o service worker", erro));
  }, []);
  return null;
}
