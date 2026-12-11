export type Video = {
  /** ID de YouTube (lo que va despues de "watch?v=") */
  youtubeId: string;
  /** Marca o produccion: "League of Legends", "Aperol"... */
  brand: string;
  /** Titulo real del video en YouTube: no se muestra, sirve de texto alternativo */
  title: string;
  /** En que bloque se muestra */
  tipo: "live" | "publicidad";
  /**
   * Solo para los videos del canal del estudio (youtube.com/@zestudiobcn).
   * Con esto se le monta a Google una ficha de video completa, que es lo que
   * puede sacarlo como resultado con miniatura. Los videos de canales ajenos
   * (Aperol, BalconyTV, LoL Esports...) no la llevan: no son nuestros para
   * describirlos. A esos los posiciona el titulo, que se ve bajo el reproductor.
   *
   * Importante: el video tiene que estar en PUBLICO en YouTube. Si esta como
   * "Oculto", Google no puede comprobarlo y la ficha sale invalida.
   */
  ficha?: {
    /** Fecha de subida en YouTube (AAAA-MM-DD) */
    publicado: string;
    /** Duracion en formato ISO 8601: PT22S son 22 segundos */
    duracion: string;
    desc: { es: string; en: string; ca: string };
  };
};

/**
 * Videos de la seccion "Nuestros Trabajos": tipo "live" o "publicidad".
 * Para anadir uno nuevo, copia el ID del enlace de YouTube.
 */
export const videos: Video[] = [
  {
    youtubeId: "ROBVh5tl1EE",
    brand: "Vèrtex (TV3)",
    title: "Vertex Sintonia TV3",
    tipo: "publicidad",
    ficha: {
      publicado: "2026-12-11",
      duracion: "PT22S",
      desc: {
        es: "Sintonía del programa Vèrtex de TV3, compuesta, producida y grabada en Z Estudio BCN, Barcelona.",
        en: "Theme music for Vèrtex, a TV3 programme, composed, produced and recorded at Z Estudio BCN in Barcelona.",
        ca: "Sintonia del programa Vèrtex de TV3, composta, produïda i gravada a Z Estudio BCN, Barcelona.",
      },
    },
  },
  {
    youtubeId: "0q8EYsyjP2Y",
    brand: "Aperol",
    title: "Himno de la Amistad",
    tipo: "publicidad",
  },
  {
    youtubeId: "Hz5i2j8XC1E",
    brand: "Cupra",
    title: "CUPRA RAVAL",
    tipo: "publicidad",
    ficha: {
      publicado: "2026-12-11",
      duracion: "PT23S",
      desc: {
        es: "Música del spot publicitario de CUPRA Raval, compuesta, producida y grabada en Z Estudio BCN, Barcelona.",
        en: "Music for the CUPRA Raval advert, composed, produced and recorded at Z Estudio BCN in Barcelona.",
        ca: "Música de l'espot publicitari de CUPRA Raval, composta, produïda i gravada a Z Estudio BCN, Barcelona.",
      },
    },
  },
  {
    youtubeId: "PZWDiXDwSek",
    brand: "League of Legends",
    title: "We have something in common · EU LCS Finals Hamburg",
    tipo: "publicidad",
  },
  {
    youtubeId: "DjgmJfqKPRQ",
    brand: "League of Legends",
    title: "EU LCS Spring Finals Hamburg · Aftermovie",
    tipo: "publicidad",
  },
  {
    youtubeId: "bnIL-j_lW5I",
    brand: "Malmö 040",
    title: "Los de Siempre (En directo · Live Session)",
    tipo: "live",
  },
  {
    youtubeId: "sOSRONM8zik",
    brand: "Malmö 040, Maren",
    title: "Voy a Estar (En directo · Live Session)",
    tipo: "live",
  },
  {
    youtubeId: "74BUbGuBhoA",
    brand: "Hey Kid",
    title: "noche de san juan (en directo)",
    tipo: "live",
  },
  {
    youtubeId: "2NZ-mldmRZQ",
    brand: "Love of Lesbian",
    title: "Cuando no me ves (BalconyTV)",
    tipo: "live",
  },
  {
    youtubeId: "KND-2c4tdSk",
    brand: "Carla Morrison",
    title: "Eres tú (BalconyTV)",
    tipo: "live",
  },
  {
    youtubeId: "s-K6VLwyPTU",
    brand: "Tommy Emmanuel",
    title: "El vaquero (BalconyTV)",
    tipo: "live",
  },
];
