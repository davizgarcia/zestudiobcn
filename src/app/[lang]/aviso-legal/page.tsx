import type { Metadata } from "next";
import ContenidoLegal from "@/components/ContenidoLegal";
import { avisoLegal } from "@/data/legal";

const SITIO = "https://zestudiobcn.com";
const IDIOMAS = ["es", "en", "ca"] as const;
const RUTA = "/aviso-legal";

export async function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const idioma = lang === "en" || lang === "ca" ? lang : "es";
  const pagina = avisoLegal[idioma];

  return {
    title: `${pagina.titulo} | Z Estudio BCN`,
    description: pagina.secciones[0].parrafos[0],
    alternates: {
      canonical: `${SITIO}/${idioma}${RUTA}`,
      languages: Object.fromEntries(IDIOMAS.map((i) => [i, `${SITIO}/${i}${RUTA}`])),
    },
  };
}

export default async function Pagina({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const idioma = lang === "en" || lang === "ca" ? lang : "es";
  return <ContenidoLegal pagina={avisoLegal[idioma]} lang={idioma} />;
}
