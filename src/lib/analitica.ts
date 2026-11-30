import { getStore } from "@netlify/blobs";

/**
 * Contador de visitas propio: cada visita suma en un resumen por dia que vive
 * en el almacen de Netlify. No se guardan IPs ni nada que identifique a nadie,
 * solo totales por pagina, pais y procedencia, asi que no hace falta banner.
 */
export type ResumenDia = {
  total: number;
  paginas: Record<string, number>;
  paises: Record<string, number>;
  origenes: Record<string, number>;
};

export const ALMACEN = "analitica";

export function claveDia(fecha: Date): string {
  return `dia/${fecha.toISOString().slice(0, 10)}`;
}

export function diasAtras(cuantos: number): string[] {
  const hoy = new Date();
  const dias: string[] = [];
  for (let i = 0; i < cuantos; i++) {
    const d = new Date(hoy);
    d.setUTCDate(d.getUTCDate() - i);
    dias.push(d.toISOString().slice(0, 10));
  }
  return dias.reverse();
}

export function almacen() {
  return getStore({ name: ALMACEN, consistency: "strong" });
}

export function resumenVacio(): ResumenDia {
  return { total: 0, paginas: {}, paises: {}, origenes: {} };
}
