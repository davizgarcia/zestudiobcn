export type Video = {
  /** ID de YouTube (lo que va despues de "watch?v=") */
  youtubeId: string;
  /** Marca o produccion: "League of Legends", "Aperol"... */
  brand: string;
  /** Titulo real del video en YouTube: se ve bajo el reproductor */
  title: string;
  /** En que bloque se muestra */
  tipo: "live" | "publicidad";
  /**
   * Datos para montarle a Google una ficha de video, que es lo que puede
   * sacarlo como resultado con miniatura.
   *
   * La lleva todo video en el que el estudio haya hecho el trabajo, este en
   * el canal que este. Lo que cambia es QUE se declara: el canal que lo
   * publico va como publisher, y el estudio como productor, que es lo cierto.
   *
   * Importante: el video tiene que estar en PUBLICO en YouTube. Si esta como
   * "Oculto", Google no puede comprobarlo y la ficha sale invalida.
   */
  ficha?: {
    /** Fecha de subida en YouTube (AAAA-MM-DD) */
    publicado: string;
    /** Duracion en segundos, tal como la da YouTube */
    segundos: number;
    /**
     * Canal de YouTube que publico el video. Si no se pone, es el del
     * estudio (youtube.com/@zestudiobcn).
     */
    canal?: string;
    /** Que hizo el estudio: la musica, o grabarlo y mezclarlo */
    rol: "musica" | "sonido";
    /** Descripcion a medida. Si falta, se genera a partir de "rol" */
    desc?: { es: string; en: string; ca: string };
  };
};

/**
 * Videos de la seccion "Nuestros Trabajos": tipo "live" o "publicidad".
 * Para anadir uno nuevo, copia el ID del enlace de YouTube.
 */
export const videos: Video[] = [
  {
    youtubeId: "wQucO6R2j50",
    brand: "Pau Casals (3Cat)",
    title: "Producción e interpretación de la careta de la película y la docuserie · Voz: Carmen Aciar",
    tipo: "publicidad",
    // Sin "ficha" a proposito: en YouTube esta OCULTO, y un video oculto no
    // lo puede comprobar Google, asi que la ficha saldria invalida. El dia
    // que se ponga en publico, anadirla: publicado 2026-12-21, 45 segundos,
    // rol "musica", y entonces si la posiciona.
  },
  {
    youtubeId: "ROBVh5tl1EE",
    brand: "Vèrtex (TV3)",
    title: "Vertex Sintonia TV3",
    tipo: "publicidad",
    ficha: {
      publicado: "2026-12-11",
      segundos: 22,
      rol: "musica",
      desc: {
        es: "Sintonía del programa Vèrtex de TV3, compuesta, producida y grabada en Z Estudio BCN, estudio de grabación en Barcelona.",
        en: "Theme music for Vèrtex, a TV3 programme, composed, produced and recorded at Z Estudio BCN, a recording studio in Barcelona.",
        ca: "Sintonia del programa Vèrtex de TV3, composta, produïda i gravada a Z Estudio BCN, estudi de gravació a Barcelona.",
      },
    },
  },
  {
    youtubeId: "0q8EYsyjP2Y",
    brand: "Aperol",
    title: "Himno de la Amistad",
    tipo: "publicidad",
    ficha: { publicado: "2025-07-09", segundos: 41, canal: "El Publicista", rol: "musica" },
  },
  {
    youtubeId: "Hz5i2j8XC1E",
    brand: "Cupra",
    title: "CUPRA RAVAL",
    tipo: "publicidad",
    ficha: {
      publicado: "2026-12-11",
      segundos: 23,
      rol: "musica",
      desc: {
        es: "Música del spot publicitario de CUPRA Raval, compuesta, producida y grabada en Z Estudio BCN, estudio de grabación en Barcelona.",
        en: "Music for the CUPRA Raval advert, composed, produced and recorded at Z Estudio BCN, a recording studio in Barcelona.",
        ca: "Música de l'espot publicitari de CUPRA Raval, composta, produïda i gravada a Z Estudio BCN, estudi de gravació a Barcelona.",
      },
    },
  },
  {
    youtubeId: "PZWDiXDwSek",
    brand: "League of Legends",
    title: "We have something in common · EU LCS Finals Hamburg",
    tipo: "publicidad",
    ficha: { publicado: "2017-04-20", segundos: 149, canal: "LoL Esports", rol: "musica" },
  },
  {
    youtubeId: "DjgmJfqKPRQ",
    brand: "League of Legends",
    title: "EU LCS Spring Finals Hamburg · Aftermovie",
    tipo: "publicidad",
    ficha: { publicado: "2017-04-30", segundos: 210, canal: "LoL Esports", rol: "musica" },
  },
  {
    youtubeId: "bnIL-j_lW5I",
    brand: "Malmö 040",
    title: "Los de Siempre (En directo · Live Session)",
    tipo: "live",
    ficha: { publicado: "2025-07-07", segundos: 201, canal: "Malmö 040", rol: "sonido" },
  },
  {
    youtubeId: "sOSRONM8zik",
    brand: "Malmö 040, Maren",
    title: "Voy a Estar (En directo · Live Session)",
    tipo: "live",
    ficha: { publicado: "2025-05-21", segundos: 210, canal: "Malmö 040", rol: "sonido" },
  },
  {
    youtubeId: "74BUbGuBhoA",
    brand: "Hey Kid",
    title: "noche de san juan (en directo)",
    tipo: "live",
    ficha: { publicado: "2025-05-07", segundos: 173, canal: "Hey Kid", rol: "sonido" },
  },
  {
    youtubeId: "2NZ-mldmRZQ",
    brand: "Love of Lesbian",
    title: "Cuando no me ves (BalconyTV)",
    tipo: "live",
    ficha: { publicado: "2016-05-25", segundos: 627, canal: "BalconyTV", rol: "sonido" },
  },
  {
    youtubeId: "KND-2c4tdSk",
    brand: "Carla Morrison",
    title: "Eres tú (BalconyTV)",
    tipo: "live",
    ficha: { publicado: "2013-11-27", segundos: 339, canal: "BalconyTV", rol: "sonido" },
  },
  {
    youtubeId: "s-K6VLwyPTU",
    brand: "Tommy Emmanuel",
    title: "El vaquero (BalconyTV)",
    tipo: "live",
    ficha: { publicado: "2016-03-23", segundos: 504, canal: "BalconyTV", rol: "sonido" },
  },
];
