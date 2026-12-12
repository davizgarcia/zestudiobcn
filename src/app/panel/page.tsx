import { almacen, conTiempoLimite, diasAtras, resumenVacio, type ResumenDia } from "@/lib/analitica";

/** El panel lee los contadores en cada visita, nunca se guarda en cache */
export const dynamic = "force-dynamic";

const DIAS = 30;

type Datos = {
  porDia: { dia: string; total: number }[];
  paginas: Record<string, number>;
  paises: Record<string, number>;
  origenes: Record<string, number>;
  error: string | null;
};

async function leer(): Promise<Datos> {
  const dias = diasAtras(DIAS);
  const vacio: Datos = {
    porDia: dias.map((dia) => ({ dia, total: 0 })),
    paginas: {},
    paises: {},
    origenes: {},
    error: null,
  };

  let store;
  try {
    store = almacen();
  } catch {
    return { ...vacio, error: "El almacen de Netlify no esta disponible aqui." };
  }

  const resumenes = await Promise.all(
    dias.map(async (dia) => {
      try {
        const datos = (await conTiempoLimite(
          store.get(`dia/${dia}`, { type: "json" })
        )) as ResumenDia | null;
        return { dia, resumen: datos ?? resumenVacio() };
      } catch {
        return { dia, resumen: resumenVacio() };
      }
    })
  );

  const suma = (destino: Record<string, number>, origen: Record<string, number>) => {
    for (const [clave, valor] of Object.entries(origen)) destino[clave] = (destino[clave] ?? 0) + valor;
  };

  const datos: Datos = { porDia: [], paginas: {}, paises: {}, origenes: {}, error: null };
  for (const { dia, resumen } of resumenes) {
    datos.porDia.push({ dia, total: resumen.total });
    suma(datos.paginas, resumen.paginas);
    suma(datos.paises, resumen.paises);
    suma(datos.origenes, resumen.origenes);
  }
  return datos;
}

function ordenar(registro: Record<string, number>, cuantos = 10) {
  return Object.entries(registro)
    .sort((a, b) => b[1] - a[1])
    .slice(0, cuantos);
}

function nombrePais(codigo: string) {
  if (codigo === "??") return "Desconocido";
  try {
    return new Intl.DisplayNames(["es"], { type: "region" }).of(codigo) ?? codigo;
  } catch {
    return codigo;
  }
}

function diaCorto(dia: string) {
  const [, mes, numero] = dia.split("-");
  return `${numero}/${mes}`;
}

function Tarjeta({ titulo, valor }: { titulo: string; valor: number }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
      <p className="text-sm text-neutral-400">{titulo}</p>
      <p className="mt-1 text-3xl font-bold text-white">{valor.toLocaleString("es-ES")}</p>
    </div>
  );
}

function Lista({
  titulo,
  filas,
  etiqueta = (clave: string) => clave,
}: {
  titulo: string;
  filas: [string, number][];
  etiqueta?: (clave: string) => string;
}) {
  const maximo = filas[0]?.[1] ?? 1;
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{titulo}</h2>
      {filas.length === 0 ? (
        <p className="text-sm text-neutral-500">Todavia no hay datos.</p>
      ) : (
        <ul className="space-y-2">
          {filas.map(([clave, valor]) => (
            <li key={clave} className="relative overflow-hidden rounded-md">
              <div
                className="absolute inset-y-0 left-0 bg-amber-500/15"
                style={{ width: `${Math.max(4, (valor / maximo) * 100)}%` }}
              />
              <div className="relative flex items-center justify-between gap-4 px-3 py-2 text-sm">
                <span className="truncate text-neutral-300">{etiqueta(clave)}</span>
                <span className="shrink-0 font-medium text-amber-500">{valor.toLocaleString("es-ES")}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function Panel() {
  const datos = await leer();
  const total30 = datos.porDia.reduce((suma, d) => suma + d.total, 0);
  const total7 = datos.porDia.slice(-7).reduce((suma, d) => suma + d.total, 0);
  const hoy = datos.porDia[datos.porDia.length - 1]?.total ?? 0;
  const pico = Math.max(1, ...datos.porDia.map((d) => d.total));

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="mb-10">
        <h1 className="text-3xl font-black uppercase tracking-tight text-white">
          Panel <span className="text-amber-500">Z Estudio BCN</span>
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          Visitas de zestudiobcn.com. Se cuentan en el servidor, sin cookies ni datos personales.
        </p>
      </header>

      {datos.error && (
        <p className="mb-8 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-300">
          {datos.error}
        </p>
      )}

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Tarjeta titulo="Hoy" valor={hoy} />
        <Tarjeta titulo="Ultimos 7 dias" valor={total7} />
        <Tarjeta titulo="Ultimos 30 dias" valor={total30} />
      </div>

      <section className="mb-8 rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Visitas por dia</h2>
        <div className="flex h-44 items-end gap-1">
          {datos.porDia.map(({ dia, total }) => (
            <div key={dia} className="group relative flex flex-1 flex-col items-center justify-end">
              <div
                className="w-full rounded-t bg-amber-500/80 transition-colors group-hover:bg-amber-400"
                style={{ height: `${(total / pico) * 100}%`, minHeight: total > 0 ? "3px" : "1px" }}
                title={`${diaCorto(dia)}: ${total}`}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-neutral-500">
          <span>{diaCorto(datos.porDia[0]?.dia ?? "")}</span>
          <span>{diaCorto(datos.porDia[datos.porDia.length - 1]?.dia ?? "")}</span>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Lista titulo="Paginas" filas={ordenar(datos.paginas)} />
        <Lista titulo="Paises" filas={ordenar(datos.paises)} etiqueta={nombrePais} />
        <Lista titulo="Procedencia" filas={ordenar(datos.origenes)} />
      </div>

      <p className="mt-10 text-xs text-neutral-600">
        Los datos empiezan el dia que se publico el contador. Se guardan resumenes por dia, nunca
        visitas sueltas ni direcciones IP.
      </p>
    </main>
  );
}
