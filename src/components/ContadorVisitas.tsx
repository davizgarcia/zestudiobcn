"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Avisa al servidor de cada pagina vista. Sin cookies ni identificadores. */
const contadas = new Set<string>();

export default function ContadorVisitas() {
  const ruta = usePathname();

  useEffect(() => {
    if (!ruta || ruta.startsWith("/panel") || contadas.has(ruta)) return;
    contadas.add(ruta);
    fetch("/api/visita", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ruta }),
      keepalive: true,
    }).catch(() => {
      // si falla, simplemente no se cuenta esta visita
    });
  }, [ruta]);

  return null;
}
