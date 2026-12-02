import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContadorVisitas from "@/components/ContadorVisitas";
import { Locale, dictionaries } from "@/i18n";
import { trabajos } from "@/data/trabajos";

const inter = Inter({ subsets: ["latin"] });

const SITIO = "https://zestudiobcn.com";

/** Titulo y descripcion por idioma: es lo que se lee en Google */
const SEO = {
  es: {
    title: "Z Estudio BCN | Estudio de grabación y producción musical en Barcelona",
    description:
      "Estudio de grabación y producción musical en Barcelona. Composición, producción, grabación, mezcla y mastering, con instrumentos y equipo analógico vintage.",
    locale: "es_ES",
  },
  en: {
    title: "Z Estudio BCN | Recording and music production studio in Barcelona",
    description:
      "Recording and music production studio in Barcelona. Songwriting, production, recording, mixing and mastering, with vintage analogue gear and instruments.",
    locale: "en_GB",
  },
  ca: {
    title: "Z Estudio BCN | Estudi de gravació i producció musical a Barcelona",
    description:
      "Estudi de gravació i producció musical a Barcelona. Composició, producció, gravació, mescla i masterització, amb instruments i equip analògic vintage.",
    locale: "ca_ES",
  },
} as const;

const IDIOMAS = ["es", "en", "ca"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const idioma = (lang === "en" || lang === "ca" ? lang : "es") as keyof typeof SEO;
  const { title, description, locale } = SEO[idioma];

  return {
    metadataBase: new URL(SITIO),
    title,
    description,
    keywords:
      "estudio de grabación Barcelona, estudio de música Barcelona, producción musical Barcelona, mezcla y mastering Barcelona, grabar maqueta Barcelona, productor musical Barcelona",
    // el codigo lo da Google Search Console; se pone en Netlify como
    // GOOGLE_SITE_VERIFICATION y aparece solo si existe
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    alternates: {
      canonical: `${SITIO}/${idioma}`,
      languages: {
        ...Object.fromEntries(IDIOMAS.map((i) => [i, `${SITIO}/${i}`])),
        "x-default": `${SITIO}/es`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITIO}/${idioma}`,
      siteName: "Z Estudio BCN",
      locale,
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Logo de Z Estudio BCN" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}

/** Ficha del negocio para Google: quienes somos, donde estamos y donde mas estamos */
function fichaNegocio(idioma: keyof typeof SEO) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITIO}/#estudio`,
    name: "Z Estudio BCN",
    description: SEO[idioma].description,
    url: `${SITIO}/${idioma}`,
    email: "hola@zestudiobcn.com",
    image: `${SITIO}/og-image.jpg`,
    logo: `${SITIO}/logos/z-mark.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Barcelona",
      postalCode: "08024",
      addressCountry: "ES",
    },
    areaServed: { "@type": "City", name: "Barcelona" },
    founder: { "@type": "Person", name: "David García" },
    knowsLanguage: ["es", "ca", "en"],
    sameAs: ["https://instagram.com/zestudiobcn"],
  };
}

export async function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }, { lang: "ca" }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const validLang = (lang === "en" || lang === "ca") ? lang : "es";
  const dict = dictionaries[validLang as Locale];

  return (
    <html lang={validLang} className="scroll-smooth">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Navbar
          dict={dict.nav}
          ui={dict.ui}
          lang={validLang as Locale}
          radio={trabajos.map((t) => ({
            title: t.title,
            artist: t.artists.join(", "),
            preview: t.preview,
          }))}
        />
        <main className="flex-grow">
          {children}
        </main>
        <Footer dict={dict.footer} lang={validLang} />
        <ContadorVisitas />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(fichaNegocio(validLang as keyof typeof SEO)) }}
        />
      </body>
    </html>
  );
}
