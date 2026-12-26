import type { MetadataRoute } from "next";
import { galeria } from "@/data/galeria";
import { GEAR_ACTIVO } from "@/config";

const SITIO = "https://zestudiobcn.com";
const IDIOMAS = ["es", "en", "ca"] as const;

/** Mapa del sitio con las tres versiones de idioma de cada pagina */
function conIdiomas(ruta: string, prioridad: number, frecuencia: "weekly" | "monthly"): MetadataRoute.Sitemap[number] {
  const url = (idioma: string) => `${SITIO}/${idioma}${ruta}`;
  return {
    url: url("es"),
    lastModified: new Date(),
    changeFrequency: frecuencia,
    priority: prioridad,
    alternates: {
      languages: Object.fromEntries(IDIOMAS.map((idioma) => [idioma, url(idioma)])),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    conIdiomas("", 1, "weekly"),
    ...(GEAR_ACTIVO ? [conIdiomas("/gear", 0.7, "monthly")] : []),
    conIdiomas("/galeria", 0.6, "monthly"),
    ...galeria.map((categoria) => conIdiomas(`/galeria/${categoria.id}`, 0.5, "monthly")),
    conIdiomas("/aviso-legal", 0.1, "monthly"),
    conIdiomas("/privacidad", 0.1, "monthly"),
  ];
}
