import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GEAR_ACTIVO } from "@/config";
import { Chakra_Petch, Share_Tech_Mono } from "next/font/google";
import GearSelector from "@/components/GearSelector";
import { gearSelector } from "@/data/gearSelector";

/** Tipografias solo de esta pantalla: el resto de la web va con Inter */
const hud = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-hud",
});

const hudMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hud-mono",
});

const SITIO = "https://zestudiobcn.com";
const IDIOMAS = ["es", "en", "ca"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const idioma = lang === "en" || lang === "ca" ? lang : "es";
  // Unos cuantos modelos de verdad en la descripcion: es lo que hace que una
  // busqueda tipo "Fender Telecaster 1968" pueda caer aqui.
  const modelos = gearSelector
    .flatMap((c) => c.items.map((i) => i.name))
    .slice(0, 6)
    .join(", ");
  const descripcion = {
    es: `Todo el equipo de Z Estudio BCN, estudio de grabación en Barcelona, uno a uno: guitarras eléctricas y acústicas, bajos, amplificadores, teclados e instrumentos. Entre otros: ${modelos}.`,
    en: `Every piece of gear at Z Estudio BCN, a recording studio in Barcelona, one by one: electric and acoustic guitars, basses, amplifiers, keyboards and instruments. Among others: ${modelos}.`,
    ca: `Tot l'equip de Z Estudio BCN, estudi de gravació a Barcelona, un a un: guitarres elèctriques i acústiques, baixos, amplificadors, teclats i instruments. Entre d'altres: ${modelos}.`,
  }[idioma];
  const titulo = {
    es: "Equipamiento | Z Estudio BCN",
    en: "Gear | Z Estudio BCN",
    ca: "Equipament | Z Estudio BCN",
  }[idioma];

  return {
    title: titulo,
    description: descripcion,
    alternates: {
      canonical: `${SITIO}/${idioma}/gear`,
      languages: Object.fromEntries(IDIOMAS.map((i) => [i, `${SITIO}/${i}/gear`])),
    },
    openGraph: {
      title: titulo,
      description: descripcion,
      url: `${SITIO}/${idioma}/gear`,
      type: "website",
    },
  };
}

export async function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }, { lang: "ca" }];
}

export default async function GearPage({ params }: { params: Promise<{ lang: string }> }) {
  // Apagada desde src/config.ts: la pagina se queda entera en el repo, pero
  // su direccion responde 404 para que nadie la vea ni la indexe.
  if (!GEAR_ACTIVO) notFound();

  const { lang } = await params;
  const validLang = lang === "en" || lang === "ca" ? lang : "es";

  return (
    <div className={`gear-page ${hud.variable} ${hudMono.variable}`}>
      <GearSelector categorias={gearSelector} lang={validLang} />
    </div>
  );
}
