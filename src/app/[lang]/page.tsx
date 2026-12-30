import { 
  Mic, Sliders, Guitar,
  Speaker, Headphones, Disc,
  Mail, MapPin, Instagram, Music, ChevronDown
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ContactForm from "@/components/ContactForm";
import ListaEstudio from "@/components/ListaEstudio";
import TrabajosGrid from "@/components/TrabajosGrid";
import VideosGrid from "@/components/VideosGrid";
import { videos } from "@/data/videos";
import { episodios } from "@/data/podcast";
import { trabajos } from "@/data/trabajos";
import Galeria from "@/components/Galeria";
import { galeria } from "@/data/galeria";
import { gear, type GearCategory } from "@/data/gear";
import { Locale, dictionaries } from "@/i18n";

const SITIO = "https://zestudiobcn.com";

/**
 * Los trabajos, en el formato que entiende Google: cada tema o disco con su
 * artista, su portada y el estudio como productor. Asi, quien busque una de
 * estas canciones puede acabar aqui.
 */
function fichaTrabajos() {
  // Se declaran los mismos que se listan: si numberOfItems dice 75 y solo
  // van 24, Google lo marca como incoherente.
  const listados = trabajos.slice(0, 24);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Trabajos de Z Estudio BCN",
    numberOfItems: listados.length,
    itemListElement: listados.map((trabajo, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": trabajo.tipo === "album" ? "MusicAlbum" : "MusicRecording",
        name: trabajo.title,
        byArtist: trabajo.artists.map((nombre) => ({ "@type": "MusicGroup", name: nombre })),
        image: `${SITIO}${trabajo.cover}`,
        url: `https://open.spotify.com/${trabajo.tipo ?? "track"}/${trabajo.spotifyId}`,
        datePublished: trabajo.released,
        producer: { "@id": `${SITIO}/#estudio` },
      },
    })),
  };
}

/** 149 segundos -> "PT2M29S", que es como Google quiere la duracion */
function duracionISO(segundos: number) {
  const m = Math.floor(segundos / 60);
  const s = segundos % 60;
  return `PT${m ? `${m}M` : ""}${s ? `${s}S` : ""}` || "PT0S";
}

/**
 * Los videos en los que ha trabajado el estudio, en el formato que entiende
 * Google: con esto una busqueda como "sintonia Vertex TV3" puede caer aqui
 * con miniatura.
 *
 * Lo que se declara es lo cierto en cada caso: quien publico el video va de
 * publisher (el canal de Aperol, el de BalconyTV, el del estudio...) y el
 * estudio va de productor, que es el trabajo que hizo. No se declara el
 * estudio como publisher de un video que subio otro.
 */
function fichaVideos(idioma: Locale) {
  const conFicha = videos.filter((v) => v.ficha);
  if (conFicha.length === 0) return null;

  const plantilla = {
    musica: {
      es: (v: string, m: string) => `Música de «${v}», para ${m}, compuesta y producida en Z Estudio BCN, estudio de grabación y producción musical en Barcelona.`,
      en: (v: string, m: string) => `Music for «${v}», for ${m}, composed and produced at Z Estudio BCN, a recording and music production studio in Barcelona.`,
      ca: (v: string, m: string) => `Música de «${v}», per a ${m}, composta i produïda a Z Estudio BCN, estudi de gravació i producció musical a Barcelona.`,
    },
    sonido: {
      es: (v: string, m: string) => `«${v}», de ${m}. Grabación y mezcla de sonido en Z Estudio BCN, estudio de grabación y producción musical en Barcelona.`,
      en: (v: string, m: string) => `«${v}», by ${m}. Sound recording and mixing at Z Estudio BCN, a recording and music production studio in Barcelona.`,
      ca: (v: string, m: string) => `«${v}», de ${m}. Gravació i mescla de so a Z Estudio BCN, estudi de gravació i producció musical a Barcelona.`,
    },
  };

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vídeos con música y sonido de Z Estudio BCN",
    numberOfItems: conFicha.length,
    itemListElement: conFicha.map((video, i) => {
      const f = video.ficha!;
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "VideoObject",
          name: `${video.brand} · ${video.title}`,
          description: f.desc
            ? f.desc[idioma]
            : plantilla[f.rol][idioma](video.title, video.brand),
          thumbnailUrl: `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`,
          uploadDate: f.publicado,
          duration: duracionISO(f.segundos),
          embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
          contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
          publisher: f.canal
            ? { "@type": "Organization", name: f.canal }
            : { "@id": `${SITIO}/#estudio` },
          producer: { "@id": `${SITIO}/#estudio` },
        },
      };
    }),
  };
}

/** La lista "Z ESTUDIO BCN" esta hecha pero todavia no se muestra */
const MOSTRAR_LISTA = false;

const gearIcons: Record<GearCategory["icon"], typeof Mic> = {
  guitar: Guitar,
  keys: Music,
  amp: Speaker,
  mic: Mic,
  monitor: Headphones,
  preamp: Sliders,
};

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const validLang = (lang === "en" || lang === "ca") ? lang : "es";
  const dict = dictionaries[validLang as Locale];

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlider slides={dict.hero.slides} ui={dict.ui} />

      {/* TRABAJOS SECTION */}
      <section id="trabajos" className="py-24 bg-[#0a0a0a] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white">{dict.trabajos.title}</h2>
          </div>

          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-white">{dict.trabajos.musicTitle}</h3>
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(fichaTrabajos()) }}
          />

          <TrabajosGrid
            trabajos={trabajos}
            dict={{
              showMore: dict.trabajos.showMoreShort,
              showLess: dict.trabajos.showLess,
              showAll: dict.trabajos.showAll,
            }}
            ui={dict.ui}
            visibles={15}
            maximo={24}
            verTodo="https://open.spotify.com/playlist/4UucilDQDAREDjJFtlHo7Q"
          />

          {/* Publicidad: el ancla se llama "spots" porque los bloqueadores de
              anuncios ocultan los elementos con id="publicidad" */}
          <div className="mt-24">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(fichaVideos(validLang as Locale)) }}
            />
            {/* limite 6 con 6 videos: no sale el boton y se ven todos. En
                cuanto entre un septimo, "Ver mas" vuelve solo. */}
            <VideosGrid
              videos={videos.filter((v) => v.tipo === "publicidad")}
              title={dict.trabajos.videosTitle}
              anchor="spots"
              limite={6}
              labels={{ more: dict.trabajos.showMoreShort, less: dict.trabajos.showLess }}
            />
          </div>

          {/* Live (no aparece en el menu de navegacion) */}
          <div className="mt-24">
            <VideosGrid
              videos={videos.filter((v) => v.tipo === "live")}
              title={dict.trabajos.liveTitle}
              anchor="live"
              limite={4}
              labels={{ more: dict.trabajos.showMoreShort, less: dict.trabajos.showLess }}
            />
          </div>

          {/* Podcast (no aparece en el menu de navegacion) */}
          <div id="podcast" className="mt-24 scroll-mt-28">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-white">{dict.trabajos.podcastTitle}</h3>
            </div>
            {/* Portadas cuadradas de alto parecido al de un video de YouTube */}
            <div className="max-w-2xl mx-auto">
            <TrabajosGrid
              trabajos={episodios.map((e) => ({
                spotifyId: e.spotifyId,
                title: e.title,
                artists: [e.show],
                cover: e.cover,
                preview: e.preview,
              }))}
              dict={{ showMore: dict.trabajos.showMoreShort, showLess: dict.trabajos.showLess }}
              ui={dict.ui}
              visibles={4}
              visiblesMovil={4}
              spotifyPath="episode"
              columnas={2}
            />
            </div>
          </div>

          {/* Lista del estudio, de lo mas nuevo a lo mas antiguo.
              Oculta de momento: poner MOSTRAR_LISTA en true para verla. */}
          {MOSTRAR_LISTA && (
            <div className="mt-20">
              <ListaEstudio
                trabajos={trabajos}
                titulo="Z ESTUDIO BCN"
                playlistUrl="https://open.spotify.com/playlist/4UucilDQDAREDjJFtlHo7Q"
                ui={dict.ui}
              />
            </div>
          )}

        </div>
      </section>

      {/* ESTUDIO SECTION */}
      <section id="estudio" className="py-24 bg-[#0a0a0a] border-t border-neutral-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Produccion musical (antes seccion propia) */}
          <div id="produccion" className="mb-24 scroll-mt-28">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-6">{dict.produccion.title}</h2>
              <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
                {dict.produccion.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 gap-6">
              <div className="lg:col-span-3 xl:col-span-1 bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl">
                <Music className="h-10 w-10 text-amber-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{dict.produccion.compTitle}</h3>
                <p className="text-neutral-400 text-sm">{dict.produccion.compDesc}</p>
              </div>

              <div className="lg:col-span-3 xl:col-span-1 bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl">
                <Disc className="h-10 w-10 text-amber-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{dict.produccion.prodTitle}</h3>
                <p className="text-neutral-400 text-sm mb-4">{dict.produccion.prodDesc}</p>
                <ul className="space-y-2 text-sm text-neutral-300">
                  {dict.produccion.prodList.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 xl:col-span-1 bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl">
                <Mic className="h-10 w-10 text-amber-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{dict.produccion.recTitle}</h3>
                <p className="text-neutral-400 text-sm mb-4">{dict.produccion.recDesc}</p>
                <ul className="space-y-2 text-sm text-neutral-300">
                  {dict.produccion.recList.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 xl:col-span-1 bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl">
                <Sliders className="h-10 w-10 text-amber-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{dict.produccion.mixTitle}</h3>
                <p className="text-neutral-400 text-sm mb-4">{dict.produccion.mixDesc}</p>
                <ul className="space-y-2 text-sm text-neutral-300">
                  {dict.produccion.mixList.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 xl:col-span-1 bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl">
                <Headphones className="h-10 w-10 text-amber-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{dict.produccion.masterTitle}</h3>
                <p className="text-neutral-400 text-sm">{dict.produccion.masterDesc}</p>
              </div>
            </div>
          </div>

          {/* Galeria del estudio */}
          <div className="mb-24">
            <Galeria categorias={galeria} titulo={dict.estudio.galleryTitle} lang={validLang} />
          </div>

          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-white">{dict.estudio.gearTitle}</h2>
          </div>

          {/* El listado va plegado: en movil era un muro enorme entre la
              galeria y el formulario de contacto. Es un <details> nativo a
              proposito: el contenido sigue en el HTML aunque este cerrado,
              asi que Google lee igual todos los modelos, y funciona sin JS. */}
          <details className="group">
            <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/50 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-amber-500 hover:text-amber-500 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">{dict.estudio.gearToggle}</span>
              <span className="hidden group-open:inline">{dict.estudio.gearToggleClose}</span>
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
            </summary>

            <div className="mt-10 columns-1 md:columns-2 lg:columns-3 gap-6">
            {gear.map((category) => {
              const Icon = gearIcons[category.icon];
              return (
                <div key={category.title} className="break-inside-avoid mb-6 bg-neutral-900/50 p-6 rounded-xl border border-neutral-800">
                  <div className="flex items-center gap-3 pb-3 mb-1 border-b border-amber-500/60">
                    <Icon className="h-5 w-5 text-amber-500 shrink-0" />
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white">
                      {validLang === "en" ? category.titleEn : validLang === "ca" ? category.titleCa : category.title}
                    </h3>
                  </div>
                  <ul>
                    {category.items.map((item, i) => (
                      <li key={i} className="flex items-baseline gap-2 py-2 border-b border-neutral-800 last:border-b-0 text-sm">
                        <span>
                          <span className="font-medium text-neutral-100">{item.name}</span>
                          {item.detail && <span className="ml-2 text-xs text-neutral-500">{item.detail}</span>}
                        </span>
                        {item.tag && (
                          <span className="ml-auto shrink-0 font-mono text-[11px] text-amber-500 border border-amber-500/30 bg-amber-500/10 rounded px-1.5 py-0.5">
                            {item.tag}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
            </div>
          </details>
        </div>
      </section>

      {/* SOBRE NOSOTROS SECTION */}
      <section id="sobre-nosotros" className="py-24 bg-[#0a0a0a] border-t border-neutral-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">{dict.nosotros.title}</h2>
          </div>

          {/* David García */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-neutral-800">
              <div className="absolute inset-0 bg-[url('/images/david-garcia.jpg')] bg-cover bg-center" />
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">{dict.nosotros.davidTitle}</h3>
              <p className="text-xl text-amber-500 mb-6">{dict.nosotros.davidSub}</p>
              <div className="space-y-4 text-neutral-300 mb-8">
                <p>{dict.nosotros.davidDesc1}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0a0a0a] border border-neutral-800 p-4 rounded-xl text-center">
                  <Sliders className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">{dict.nosotros.davidRoles[0]}</p>
                </div>
                <div className="bg-[#0a0a0a] border border-neutral-800 p-4 rounded-xl text-center">
                  <Music className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">{dict.nosotros.davidRoles[1]}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Joan Isern */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-row-reverse lg:flex-row">
            <div className="order-2 lg:order-1">
              <h3 className="text-4xl font-bold text-white mb-2">{dict.nosotros.joanTitle}</h3>
              <p className="text-xl text-amber-500 mb-6">{dict.nosotros.joanSub}</p>
              <div className="space-y-4 text-neutral-300 mb-8">
                <p>{dict.nosotros.joanDesc1}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0a0a0a] border border-neutral-800 p-4 rounded-xl text-center">
                  <Sliders className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">{dict.nosotros.joanRoles[0]}</p>
                </div>
                <div className="bg-[#0a0a0a] border border-neutral-800 p-4 rounded-xl text-center">
                  <Music className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">{dict.nosotros.joanRoles[1]}</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative h-[500px] rounded-2xl overflow-hidden border border-neutral-800">
              <div className="absolute inset-0 bg-[url('/images/joan-isern.jpg')] bg-cover bg-top" />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO SECTION */}
      <section id="contacto" className="py-24 bg-neutral-900 border-t border-neutral-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">{dict.contacto.title}</h2>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
              {dict.contacto.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <a href="mailto:hola@zestudiobcn.com" className="flex items-center p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-amber-500 transition-colors group">
                <div className="bg-amber-500/10 p-3 rounded-lg group-hover:bg-amber-500/20 transition-colors">
                  <Mail className="h-6 w-6 text-amber-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-neutral-400">{dict.contacto.email}</p>
                  <p className="text-lg font-medium text-white">hola@zestudiobcn.com</p>
                </div>
              </a>
              <div className="flex items-center p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
                <div className="bg-amber-500/10 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-amber-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-neutral-400">{dict.contacto.location}</p>
                  <p className="text-lg font-medium text-white">{dict.contacto.locationDesc}</p>
                </div>
              </div>
              <a href="https://instagram.com/zestudiobcn" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-amber-500 transition-colors group">
                <div className="bg-amber-500/10 p-3 rounded-lg group-hover:bg-amber-500/20 transition-colors">
                  <Instagram className="h-6 w-6 text-amber-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-neutral-400">{dict.contacto.instagram}</p>
                  <p className="text-lg font-medium text-white">@zestudiobcn</p>
                </div>
              </a>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">{dict.contacto.formTitle}</h3>
              <ContactForm dict={dict.contacto} ui={dict.ui} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
