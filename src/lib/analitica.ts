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
  // La consistencia fuerte hace falta para que onlyIfMatch cuente bien.
  //
  // Nota (12-dic-2026): en el proyecto zestudiobcn-fsen el almacen no
  // responde, ni con consistencia fuerte ni sin ella: toda operacion se
  // queda colgada y la corta conTiempoLimite(). Se probo quitarla y no
  // cambio nada, asi que el problema no es este. Netlify muestra Blobs
  // como "Not in use yet" en el proyecto.
  return getStore({ name: ALMACEN, consistency: "strong" });
}

/**
 * Corta cualquier operacion del almacen que tarde de mas.
 *
 * Hace falta porque cuando el almacen no esta disponible NO da error: se
 * queda colgado. La funcion de Netlify se queda esperando hasta su tope de
 * 60 s y la matan, asi que el try/catch de quien llama no llega a saltar
 * nunca. Con esto el fallo es inmediato y el visitante no espera.
 */
export async function conTiempoLimite<T>(promesa: Promise<T>, ms = 2500): Promise<T> {
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promesa,
      new Promise<never>((_, rechaza) => {
        temporizador = setTimeout(
          () => rechaza(new Error(`el almacen no respondio en ${ms} ms`)),
          ms
        );
      }),
    ]);
  } finally {
    // sin esto el temporizador pendiente retrasa el cierre de la funcion
    if (temporizador) clearTimeout(temporizador);
  }
}

export function resumenVacio(): ResumenDia {
  return { total: 0, paginas: {}, paises: {}, origenes: {} };
}
