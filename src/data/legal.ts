/**
 * Textos de las paginas legales (/aviso-legal y /privacidad).
 *
 * Los datos del titular son reales y obligatorios: la LSSI-CE pide nombre,
 * NIF y domicilio de quien presta el servicio.
 *
 * La politica de privacidad describe lo que esta web hace de verdad, que es
 * muy poco: el formulario de contacto NO envia nada a ningun servidor, abre
 * el programa de correo del visitante con el mensaje escrito; y el contador
 * de visitas no pone cookies ni guarda la IP, solo suma un recuento diario.
 * Si algun dia se cambia el formulario por uno que envie al servidor, o se
 * anade analitica de terceros, HAY QUE ACTUALIZAR ESTOS TEXTOS.
 */

export const TITULAR = {
  nombre: "David García García",
  nif: "72087051Z",
  /**
   * Calle y numero, sin piso: es lo que pide el articulo 10 de la LSSI y
   * solo se usa aqui, en el aviso legal y la politica de privacidad.
   *
   * NO ponerla en ningun otro sitio (decision de David, 12-dic-2026): el
   * marcado LocalBusiness que lee Google, el apartado de Contacto y el pie
   * se quedan con "08024 Barcelona" a secas. El domicilio es su casa y no
   * quiere que figure como direccion del negocio.
   */
  direccion: "Alexandre de Torrelles, 15 · 08024 Barcelona",
  email: "hola@zestudiobcn.com",
  web: "https://zestudiobcn.com",
} as const;

export type Seccion = { titulo: string; parrafos: string[] };
export type PaginaLegal = { titulo: string; actualizado: string; secciones: Seccion[] };

/** Fecha de la ultima revision de estos textos */
const ACTUALIZADO = "2026-12-12";

export const avisoLegal: Record<"es" | "en" | "ca", PaginaLegal> = {
  es: {
    titulo: "Aviso legal",
    actualizado: ACTUALIZADO,
    secciones: [
      {
        titulo: "Titular del sitio web",
        parrafos: [
          `Titular: ${TITULAR.nombre}`,
          `NIF: ${TITULAR.nif}`,
          `Domicilio: ${TITULAR.direccion}`,
          `Correo electrónico: ${TITULAR.email}`,
          `Sitio web: ${TITULAR.web}`,
          "Actividad: estudio de grabación y producción musical (composición, producción, grabación, mezcla y mastering).",
        ],
      },
      {
        titulo: "Objeto",
        parrafos: [
          "Este aviso regula el uso de este sitio web, que tiene carácter informativo y de presentación de los servicios del estudio. Navegar por él implica aceptar lo que aquí se dice.",
          "Esta web no vende productos ni servicios en línea: no hay carrito, pagos ni contratación. Cualquier encargo se acuerda directamente por correo electrónico.",
        ],
      },
      {
        titulo: "Propiedad intelectual",
        parrafos: [
          "Los textos, las fotografías del estudio y de su equipamiento, el diseño y el logotipo son propiedad del titular o se usan con permiso de quien los hizo.",
          "Las grabaciones y vídeos que aparecen enlazados pertenecen a sus artistas, sellos y productoras. Se muestran a modo de portfolio, para enseñar el trabajo realizado en el estudio, y se reproducen desde sus plataformas originales (YouTube y Spotify), con sus propias condiciones.",
          "Puedes enlazar a esta web libremente. Para reutilizar textos o fotografías, escribe antes.",
        ],
      },
      {
        titulo: "Responsabilidad",
        parrafos: [
          "El titular cuida de que la información esté actualizada y sea correcta, pero no puede garantizar que no haya errores ni que el sitio esté disponible sin interrupciones.",
          "Esta web enlaza a sitios de terceros (YouTube, Spotify, Instagram). El titular no controla su contenido ni responde de él.",
        ],
      },
      {
        titulo: "Legislación aplicable",
        parrafos: [
          "Esta relación se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Barcelona, salvo que la ley imponga otro fuero.",
        ],
      },
    ],
  },
  en: {
    titulo: "Legal notice",
    actualizado: ACTUALIZADO,
    secciones: [
      {
        titulo: "Site owner",
        parrafos: [
          `Owner: ${TITULAR.nombre}`,
          `Spanish tax ID (NIF): ${TITULAR.nif}`,
          `Address: ${TITULAR.direccion}, Spain`,
          `Email: ${TITULAR.email}`,
          `Website: ${TITULAR.web}`,
          "Activity: recording and music production studio (composing, production, recording, mixing and mastering).",
        ],
      },
      {
        titulo: "Purpose",
        parrafos: [
          "This notice governs the use of this website, which exists to present the studio and its services. Browsing it means accepting these terms.",
          "This site sells nothing online: there is no cart, no payment and no contracting. Any work is agreed directly by email.",
        ],
      },
      {
        titulo: "Intellectual property",
        parrafos: [
          "The texts, the photographs of the studio and its gear, the design and the logo belong to the owner or are used with the permission of whoever made them.",
          "The recordings and videos linked here belong to their artists, labels and production companies. They are shown as a portfolio of work done at the studio, and play from their original platforms (YouTube and Spotify) under those platforms' own terms.",
          "You may link to this site freely. To reuse texts or photographs, please ask first.",
        ],
      },
      {
        titulo: "Liability",
        parrafos: [
          "The owner keeps the information current and accurate as far as possible, but cannot guarantee that it is free of errors or that the site will always be available.",
          "This site links to third-party sites (YouTube, Spotify, Instagram). The owner neither controls nor is responsible for their content.",
        ],
      },
      {
        titulo: "Applicable law",
        parrafos: [
          "This relationship is governed by Spanish law. For any dispute, the parties submit to the courts of Barcelona, unless the law requires otherwise.",
        ],
      },
    ],
  },
  ca: {
    titulo: "Avís legal",
    actualizado: ACTUALIZADO,
    secciones: [
      {
        titulo: "Titular del lloc web",
        parrafos: [
          `Titular: ${TITULAR.nombre}`,
          `NIF: ${TITULAR.nif}`,
          `Domicili: ${TITULAR.direccion}`,
          `Correu electrònic: ${TITULAR.email}`,
          `Lloc web: ${TITULAR.web}`,
          "Activitat: estudi de gravació i producció musical (composició, producció, gravació, mescla i masterització).",
        ],
      },
      {
        titulo: "Objecte",
        parrafos: [
          "Aquest avís regula l'ús d'aquest lloc web, que té caràcter informatiu i de presentació dels serveis de l'estudi. Navegar-hi implica acceptar el que s'hi diu.",
          "Aquest web no ven productes ni serveis en línia: no hi ha cistella, pagaments ni contractació. Qualsevol encàrrec s'acorda directament per correu electrònic.",
        ],
      },
      {
        titulo: "Propietat intel·lectual",
        parrafos: [
          "Els textos, les fotografies de l'estudi i del seu equipament, el disseny i el logotip són propietat del titular o s'usen amb permís de qui els va fer.",
          "Els enregistraments i vídeos enllaçats pertanyen als seus artistes, segells i productores. Es mostren a tall de portfolio, per ensenyar la feina feta a l'estudi, i es reprodueixen des de les seves plataformes originals (YouTube i Spotify), amb les seves pròpies condicions.",
          "Pots enllaçar aquest web lliurement. Per reutilitzar textos o fotografies, escriu abans.",
        ],
      },
      {
        titulo: "Responsabilitat",
        parrafos: [
          "El titular procura que la informació estigui actualitzada i sigui correcta, però no pot garantir que no hi hagi errors ni que el lloc estigui disponible sense interrupcions.",
          "Aquest web enllaça a llocs de tercers (YouTube, Spotify, Instagram). El titular no en controla el contingut ni en respon.",
        ],
      },
      {
        titulo: "Legislació aplicable",
        parrafos: [
          "Aquesta relació es regeix per la legislació espanyola. Per a qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals de Barcelona, llevat que la llei imposi un altre fur.",
        ],
      },
    ],
  },
};

export const privacidad: Record<"es" | "en" | "ca", PaginaLegal> = {
  es: {
    titulo: "Política de privacidad",
    actualizado: ACTUALIZADO,
    secciones: [
      {
        titulo: "En resumen",
        parrafos: [
          "Esta web no usa cookies, no te sigue y no recoge tus datos personales. Por eso no verás ningún aviso de cookies: no hay nada que consentir.",
          "El formulario de contacto no envía nada a ningún servidor: abre tu propio programa de correo con el mensaje ya escrito, para que lo envíes tú. Hasta que no le des a enviar en tu correo, aquí no ha pasado nada.",
        ],
      },
      {
        titulo: "Responsable del tratamiento",
        parrafos: [
          `${TITULAR.nombre} · NIF ${TITULAR.nif}`,
          TITULAR.direccion,
          `Correo electrónico: ${TITULAR.email}`,
        ],
      },
      {
        titulo: "Qué datos se tratan y por qué",
        parrafos: [
          "Si nos escribes un correo: tratamos tu nombre, tu dirección de correo y lo que nos cuentes, con la única finalidad de responderte y, si hay encargo, gestionarlo. La base legal es tu propia solicitud (artículo 6.1.b del RGPD) y nuestro interés legítimo en atender a quien nos escribe (artículo 6.1.f).",
          "Conservamos esa correspondencia mientras dure la relación y, después, el tiempo que exijan las obligaciones legales (por ejemplo, las fiscales). Si prefieres que borremos un correo antes, pídelo y se borra.",
          "Contador de visitas: la web lleva un recuento propio, sin cookies y sin guardar tu dirección IP. Solo se suma, por día, cuántas visitas ha tenido cada página, desde qué país (el código de dos letras, tipo ES) y desde qué sitio se ha llegado. Son cifras agregadas que no permiten identificar a nadie, ni a ti ni a tu dispositivo.",
          "No se hace perfilado ni decisiones automatizadas, y no se vende ni cede tu información a nadie con fines comerciales.",
        ],
      },
      {
        titulo: "Quién más interviene",
        parrafos: [
          "Alojamiento web: Netlify, Inc. (Estados Unidos), que como cualquier servidor procesa las peticiones necesarias para servirte la página. Las transferencias internacionales se amparan en las garantías previstas en el capítulo V del RGPD.",
          "Correo electrónico: Zoho Corporation, con los buzones alojados en la Unión Europea (zohomail.eu).",
          "Contenido incrustado: los vídeos se reproducen desde YouTube en su modo sin cookies (youtube-nocookie.com) y la música desde Spotify. Al darle al play, esas plataformas pueden recoger datos propios conforme a sus políticas, sobre las que no tenemos control.",
        ],
      },
      {
        titulo: "Tus derechos",
        parrafos: [
          "Puedes pedir acceso a tus datos, su rectificación o supresión, la limitación u oposición al tratamiento, y la portabilidad. Para ejercerlos, escribe a " + TITULAR.email + " indicando qué quieres y acreditando tu identidad.",
          "Si crees que no se han atendido bien tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
        ],
      },
    ],
  },
  en: {
    titulo: "Privacy policy",
    actualizado: ACTUALIZADO,
    secciones: [
      {
        titulo: "In short",
        parrafos: [
          "This site uses no cookies, does not track you and does not collect your personal data. That is why you will see no cookie banner: there is nothing to consent to.",
          "The contact form sends nothing to any server: it opens your own mail program with the message already written, for you to send. Until you press send in your own email, nothing has happened here.",
        ],
      },
      {
        titulo: "Data controller",
        parrafos: [
          `${TITULAR.nombre} · Spanish tax ID (NIF) ${TITULAR.nif}`,
          TITULAR.direccion,
          `Email: ${TITULAR.email}`,
        ],
      },
      {
        titulo: "What data is processed, and why",
        parrafos: [
          "If you email us: we process your name, your email address and whatever you tell us, for the sole purpose of replying and, if there is work to do, handling it. The legal basis is your own request (Article 6.1.b GDPR) and our legitimate interest in answering those who write to us (Article 6.1.f).",
          "We keep that correspondence for as long as the relationship lasts and afterwards for as long as legal obligations require (tax rules, for instance). If you would rather we deleted an email sooner, ask and it is deleted.",
          "Visit counter: the site keeps its own count, without cookies and without storing your IP address. All that is recorded, per day, is how many visits each page had, from which country (the two-letter code, such as ES) and which site they came from. These are aggregate figures that cannot identify anyone, neither you nor your device.",
          "There is no profiling or automated decision-making, and your information is never sold or passed to anyone for commercial purposes.",
        ],
      },
      {
        titulo: "Who else is involved",
        parrafos: [
          "Web hosting: Netlify, Inc. (United States), which like any server processes the requests needed to serve you the page. International transfers rely on the safeguards set out in Chapter V of the GDPR.",
          "Email: Zoho Corporation, with mailboxes hosted in the European Union (zohomail.eu).",
          "Embedded content: videos play from YouTube in its no-cookie mode (youtube-nocookie.com) and music from Spotify. Once you press play, those platforms may collect their own data under their own policies, over which we have no control.",
        ],
      },
      {
        titulo: "Your rights",
        parrafos: [
          "You may request access to your data, its rectification or erasure, the restriction of or objection to processing, and portability. To exercise them, write to " + TITULAR.email + " stating what you want and proving your identity.",
          "If you believe your rights have not been properly handled, you may complain to the Spanish Data Protection Agency (www.aepd.es).",
        ],
      },
    ],
  },
  ca: {
    titulo: "Política de privacitat",
    actualizado: ACTUALIZADO,
    secciones: [
      {
        titulo: "En resum",
        parrafos: [
          "Aquest web no fa servir galetes, no et segueix i no recull les teves dades personals. Per això no hi veuràs cap avís de galetes: no hi ha res a consentir.",
          "El formulari de contacte no envia res a cap servidor: obre el teu propi programa de correu amb el missatge ja escrit, perquè l'enviïs tu. Fins que no premis enviar al teu correu, aquí no ha passat res.",
        ],
      },
      {
        titulo: "Responsable del tractament",
        parrafos: [
          `${TITULAR.nombre} · NIF ${TITULAR.nif}`,
          TITULAR.direccion,
          `Correu electrònic: ${TITULAR.email}`,
        ],
      },
      {
        titulo: "Quines dades es tracten i per què",
        parrafos: [
          "Si ens escrius un correu: tractem el teu nom, la teva adreça de correu i allò que ens expliquis, amb l'única finalitat de respondre't i, si hi ha encàrrec, gestionar-lo. La base legal és la teva pròpia sol·licitud (article 6.1.b del RGPD) i el nostre interès legítim a atendre qui ens escriu (article 6.1.f).",
          "Conservem aquesta correspondència mentre duri la relació i, després, el temps que exigeixin les obligacions legals (per exemple, les fiscals). Si prefereixes que esborrem un correu abans, demana-ho i s'esborra.",
          "Comptador de visites: el web porta un recompte propi, sense galetes i sense desar la teva adreça IP. Només se suma, per dia, quantes visites ha tingut cada pàgina, des de quin país (el codi de dues lletres, tipus ES) i des de quin lloc s'hi ha arribat. Són xifres agregades que no permeten identificar ningú, ni a tu ni al teu dispositiu.",
          "No es fa perfilat ni decisions automatitzades, i no es ven ni es cedeix la teva informació a ningú amb finalitats comercials.",
        ],
      },
      {
        titulo: "Qui més hi intervé",
        parrafos: [
          "Allotjament web: Netlify, Inc. (Estats Units), que com qualsevol servidor processa les peticions necessàries per servir-te la pàgina. Les transferències internacionals s'emparen en les garanties previstes al capítol V del RGPD.",
          "Correu electrònic: Zoho Corporation, amb les bústies allotjades a la Unió Europea (zohomail.eu).",
          "Contingut incrustat: els vídeos es reprodueixen des de YouTube en el seu mode sense galetes (youtube-nocookie.com) i la música des de Spotify. En prémer play, aquestes plataformes poden recollir dades pròpies segons les seves polítiques, sobre les quals no tenim control.",
        ],
      },
      {
        titulo: "Els teus drets",
        parrafos: [
          "Pots demanar accés a les teves dades, la rectificació o supressió, la limitació o oposició al tractament, i la portabilitat. Per exercir-los, escriu a " + TITULAR.email + " indicant què vols i acreditant la teva identitat.",
          "Si creus que no s'han atès bé els teus drets, pots reclamar davant l'Agència Espanyola de Protecció de Dades (www.aepd.es).",
        ],
      },
    ],
  },
};
