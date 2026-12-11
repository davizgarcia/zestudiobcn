import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import GaleriaFotos from "@/components/GaleriaFotos";
import { galeria } from "@/data/galeria";
import { gear } from "@/data/gear";
import { Locale, dictionaries } from "@/i18n";

const SITIO = "https://zestudiobcn.com";

export async function generateStaticParams() {
  return ["es", "en", "ca"].flatMap((lang) =>
    galeria.map((c) => ({ lang, categoria: c.id }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; categoria: string }>;
}): Promise<Metadata> {
  const { lang, categoria } = await params;
  const c = galeria.find((x) => x.id === categoria);
  if (!c) return {};
  const idioma = lang === "en" || lang === "ca" ? lang : "es";
  // Para Google se usa el nombre descriptivo ("Guitarras electricas"), no la
  // palabra que se pinta sobre la foto ("Electric"), que no dice nada.
  const titulo = c.seo
    ? c.seo[idioma]
    : idioma === "en"
      ? c.titleEn
      : idioma === "ca"
        ? c.titleCa
        : c.title;
  // Unos cuantos modelos reales de los que se ven en esta galeria: es lo que
  // hace que una busqueda tipo "Fender Telecaster Barcelona" pueda caer aqui.
  const modelos = (c.gear ?? [])
    .flatMap((titulo) => gear.find((g) => g.title === titulo)?.items ?? [])
    .map((item) => item.name)
    .slice(0, 5)
    .join(", ");
  const descripcion = {
    es: `${titulo} del estudio de grabación Z Estudio BCN, en Barcelona.`,
    en: `${titulo} at Z Estudio BCN, a recording studio in Barcelona.`,
    ca: `${titulo} de l'estudi de gravació Z Estudio BCN, a Barcelona.`,
  }[idioma] + (modelos ? ` ${modelos}.` : "");

  return {
    title: `${titulo} | Z Estudio BCN`,
    description: descripcion,
    alternates: {
      canonical: `${SITIO}/${idioma}/galeria/${c.id}`,
      languages: {
        ...Object.fromEntries(
          ["es", "en", "ca"].map((i) => [i, `${SITIO}/${i}/galeria/${c.id}`])
        ),
        "x-default": `${SITIO}/es/galeria/${c.id}`,
      },
    },
    openGraph: {
      title: `${titulo} | Z Estudio BCN`,
      description: descripcion,
      url: `${SITIO}/${idioma}/galeria/${c.id}`,
      siteName: "Z Estudio BCN",
      type: "article",
      images: [{ url: c.portada, alt: titulo }],
    },
  };
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ lang: string; categoria: string }>;
}) {
  const { lang, categoria } = await params;
  const validLang = (lang === "en" || lang === "ca") ? lang : "es";
  const dict = dictionaries[validLang as Locale];

  const c = galeria.find((x) => x.id === categoria);
  if (!c) notFound();

  const titulo = validLang === "en" ? c.titleEn : validLang === "ca" ? c.titleCa : c.title;

  // Los equipos que se ven en esta galeria, sacados de gear.ts. Es texto de
  // verdad en la pagina, que es lo que posiciona: quien busque "Gibson ES-345"
  // o "Fender Telecaster Barcelona" puede acabar aqui.
  const equipos = (c.gear ?? []).flatMap((titulo) => {
    const cat = gear.find((g) => g.title === titulo);
    if (!cat) return [];
    return [{
      titulo:
        validLang === "en" ? cat.titleEn : validLang === "ca" ? cat.titleCa : cat.title,
      items: cat.items,
    }];
  });

  return (
    <div className="bg-[#0a0a0a] py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${validLang}#galeria`}
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 transition-colors hover:text-amber-500"
        >
          <ArrowLeft className="h-4 w-4" />
          {dict.estudio.galleryTitle}
        </Link>

        <h1 className="mt-6 mb-10 text-4xl font-bold text-white">{titulo}</h1>

        <GaleriaFotos
          fotos={c.fotos}
          labels={{ close: dict.ui.close, prev: dict.ui.prevPhoto, next: dict.ui.nextPhoto }}
        />

        {equipos.length > 0 && (
          <div className="mt-20 border-t border-neutral-800 pt-10">
            <h2 className="mb-8 text-2xl font-bold text-white">
              {dict.estudio.galleryGearTitle}
            </h2>
            <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
              {equipos.map((grupo) => (
                <div key={grupo.titulo} className="mb-8 break-inside-avoid">
                  <h3 className="mb-3 border-b border-amber-500/60 pb-2 text-sm font-bold uppercase tracking-widest text-white">
                    {grupo.titulo}
                  </h3>
                  <ul>
                    {grupo.items.map((item, i) => (
                      <li
                        key={i}
                        className="border-b border-neutral-800 py-2 text-sm text-neutral-300 last:border-b-0"
                      >
                        <span className="font-medium text-neutral-100">{item.name}</span>
                        {item.detail && (
                          <span className="ml-2 text-xs text-neutral-500">{item.detail}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
