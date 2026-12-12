import { NextResponse } from "next/server";
import { almacen, claveDia, conTiempoLimite, resumenVacio, type ResumenDia } from "@/lib/analitica";

/** Suma una visita al resumen del dia. Sin cookies y sin guardar la IP. */

const MAX_INTENTOS = 5;

function pais(cabeceras: Headers): string {
  // Netlify manda la geolocalizacion en x-nf-geo (JSON en base64)
  const geo = cabeceras.get("x-nf-geo");
  if (geo) {
    try {
      const datos = JSON.parse(Buffer.from(geo, "base64").toString("utf8"));
      const codigo = datos?.country?.code;
      if (typeof codigo === "string" && codigo.length === 2) return codigo.toUpperCase();
    } catch {
      // cabecera ilegible: seguimos con las alternativas
    }
  }
  const sueltas = ["x-country", "x-nf-country", "cf-ipcountry", "x-vercel-ip-country"];
  for (const nombre of sueltas) {
    const valor = cabeceras.get(nombre);
    if (valor && valor.length === 2) return valor.toUpperCase();
  }
  return "??";
}

function origen(referencia: string | null, propio: string): string {
  if (!referencia) return "directo";
  try {
    const host = new URL(referencia).hostname.replace(/^www\./, "");
    return host === propio ? "directo" : host;
  } catch {
    return "directo";
  }
}

function limpiarRuta(ruta: unknown): string | null {
  if (typeof ruta !== "string" || !ruta.startsWith("/") || ruta.length > 120) return null;
  // nos quedamos solo con el camino, sin parametros ni anclas
  return ruta.split(/[?#]/)[0];
}

function sumar(resumen: ResumenDia, ruta: string, codigoPais: string, procedencia: string): ResumenDia {
  return {
    total: resumen.total + 1,
    paginas: { ...resumen.paginas, [ruta]: (resumen.paginas[ruta] ?? 0) + 1 },
    paises: { ...resumen.paises, [codigoPais]: (resumen.paises[codigoPais] ?? 0) + 1 },
    origenes: { ...resumen.origenes, [procedencia]: (resumen.origenes[procedencia] ?? 0) + 1 },
  };
}

export async function POST(request: Request) {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const ruta = limpiarRuta((cuerpo as { ruta?: unknown })?.ruta);
  if (!ruta || ruta.startsWith("/panel")) return NextResponse.json({ ok: true });

  const codigoPais = pais(request.headers);
  const procedencia = origen(request.headers.get("referer"), new URL(request.url).hostname);
  const clave = claveDia(new Date());

  try {
    const store = almacen();
    // varias visitas a la vez pueden pisarse: escribimos solo si nadie ha
    // tocado el resumen mientras tanto, y si nos pisan, reintentamos
    for (let intento = 0; intento < MAX_INTENTOS; intento++) {
      const actual = await conTiempoLimite(store.getWithMetadata(clave, { type: "json" }));
      if (!actual) {
        const escrito = await conTiempoLimite(
          store.setJSON(clave, sumar(resumenVacio(), ruta, codigoPais, procedencia), {
            onlyIfNew: true,
          })
        );
        if (escrito.modified !== false) return NextResponse.json({ ok: true });
      } else {
        const nuevo = sumar(actual.data as ResumenDia, ruta, codigoPais, procedencia);
        const escrito = await conTiempoLimite(store.setJSON(clave, nuevo, { onlyIfMatch: actual.etag }));
        if (escrito.modified !== false) return NextResponse.json({ ok: true });
      }
    }
  } catch (fallo) {
    // sin almacen (por ejemplo en local) la visita simplemente no se cuenta.
    // Se deja constancia en el registro: si esto sale en produccion, es que
    // el almacen de Netlify no esta respondiendo.
    console.error("[visita] no se pudo guardar:", fallo);
    return NextResponse.json({ ok: false }, { status: 202 });
  }

  // si tras varios intentos sigue habiendo carrera, se pierde esta visita
  return NextResponse.json({ ok: false }, { status: 202 });
}
