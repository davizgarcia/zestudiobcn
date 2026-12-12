import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { PaginaLegal } from "@/data/legal";

const VOLVER = { es: "Volver al inicio", en: "Back to home", ca: "Tornar a l'inici" } as const;
const ACTUALIZADO = {
  es: "Última actualización",
  en: "Last updated",
  ca: "Darrera actualització",
} as const;

/** Las dos paginas legales comparten este cuerpo: solo cambia el texto */
export default function ContenidoLegal({
  pagina,
  lang,
}: {
  pagina: PaginaLegal;
  lang: "es" | "en" | "ca";
}) {
  const fecha = new Date(pagina.actualizado).toLocaleDateString(
    lang === "en" ? "en-GB" : lang === "ca" ? "ca-ES" : "es-ES",
    { day: "numeric", month: "long", year: "numeric" }
  );

  return (
    <main className="min-h-screen bg-neutral-950 px-6 pb-24 pt-28">
      <div className="mx-auto max-w-3xl">
        <Link
          href={`/${lang}#inicio`}
          className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-amber-500"
        >
          <ArrowLeft className="h-4 w-4" />
          {VOLVER[lang]}
        </Link>

        <h1 className="text-3xl font-bold text-white md:text-4xl">{pagina.titulo}</h1>
        <p className="mt-3 text-sm text-neutral-500">
          {ACTUALIZADO[lang]}: <time dateTime={pagina.actualizado}>{fecha}</time>
        </p>

        <div className="mt-12 space-y-10">
          {pagina.secciones.map((seccion) => (
            <section key={seccion.titulo}>
              <h2 className="text-lg font-bold text-amber-500">{seccion.titulo}</h2>
              <div className="mt-3 space-y-3">
                {seccion.parrafos.map((parrafo, i) => (
                  <p key={i} className="text-neutral-400 leading-relaxed">
                    {parrafo}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
