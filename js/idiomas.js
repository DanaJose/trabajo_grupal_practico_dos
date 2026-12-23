```javascript
/* =========================================================
   idiomas.js — KatDog
   Sistema de traducción Español / Inglés
   ========================================================= */


/* =========================================================
   DICCIONARIO PRINCIPAL
   ========================================================= */

const traducciones = {

  // NAVEGACIÓN
  inicio: {
    es: "Inicio",
    en: "Home"
  },
  katdog: {
    es: "KatDog",
    en: "KatDog"
  },
  sobre: {
    es: "Sobre KatDog",
    en: "About KatDog"
  },
  trayectoria: {
    es: "Trayectoria",
    en: "Career"
  },
  musica: {
    es: "Música",
    en: "Music"
  },
  envivo: {
    es: "En vivo",
    en: "Live"
  },
  galeria: {
    es: "Galería",
    en: "Gallery"
  },
  contacto: {
    es: "Contacto",
    en: "Contact"
  },

  abrirMenu: {
    es: "Abrir menú",
    en: "Open menu"
  },

  // INICIO
  tituloPortada: {
    es: "KatDog, dúo de DJs de Salta",
    en: "KatDog, DJ duo from Salta"
  },

  // TRAYECTORIA
  pageTitle: {
    es: "Trayectoria | KatDog",
    en: "Career | KatDog"
  },
  perfil: {
    es: "KATDOG — ARTIST PROFILE",
    en: "KATDOG — ARTIST PROFILE"
  },
  tituloTrayectoria: {
    es: "TRAYECTORIA",
    en: "CAREER"
  },
  recorrido: {
    es: "Recorrido musical",
    en: "Musical journey"
  },
  anosMusica: {
    es: "AÑOS EN LA MÚSICA",
    en: "YEARS IN MUSIC"
  },
  anosElectronica: {
    es: "AÑOS EN LA ESCENA ELECTRÓNICA",
    en: "YEARS IN THE ELECTRONIC MUSIC SCENE"
  },
  textoRecorrido: {
    es: "KATDOG cuenta con aproximadamente diez años de experiencia en la música y siete años dentro de la escena electrónica. Sus integrantes comenzaron desarrollando sus propios recorridos como DJs hasta consolidarse como dúo.",
    en: "KATDOG has approximately ten years of experience in music and seven years within the electronic music scene. Its members began by developing their own careers as DJs before establishing themselves as a duo."
  },
  estilo: {
    es: "Estilo y sonido",
    en: "Style and sound"
  },
  textoEstilo1: {
    es: "Su propuesta musical se centra en los géneros House y Tech House, explorando diferentes sonidos y matices dentro de la música electrónica. Su identidad sonora encuentra referencias en artistas como Solomun y Loco Dice, cuyas influencias dialogan con una búsqueda musical propia.",
    en: "Their musical approach focuses on House and Tech House, exploring different sounds and nuances within electronic music. Their sonic identity draws inspiration from artists such as Solomun and Loco Dice, whose influences interact with their own musical exploration."
  },
  textoEstilo2: {
    es: "Sus sets combinan selecciones individuales que se complementan y evolucionan durante cada presentación, construyendo una dinámica musical flexible y espontánea.",
    en: "Their sets combine individual selections that complement one another and evolve throughout each performance, creating a flexible and spontaneous musical dynamic."
  },
  presentaciones: {
    es: "Trayectoria y proyección",
    en: "Career and future direction"
  },
  textoPresentaciones1: {
    es: "Desde sus comienzos como dúo, el proyecto ha desarrollado un recorrido en constante crecimiento. Entre los momentos destacados de su trayectoria se encuentra su primera presentación conjunta, ante un público de más de 3.000 personas.",
    en: "Since its beginnings as a duo, the project has followed a path of continuous growth. One of the highlights of their career was their first performance together, in front of an audience of more than 3,000 people."
  },
  textoPresentaciones2: {
    es: "Actualmente, continúa consolidando su identidad artística y proyectando su propuesta hacia nuevos escenarios, con el objetivo de ampliar su presencia dentro de la escena electrónica.",
    en: "Today, the project continues to strengthen its artistic identity and bring its sound to new stages, with the goal of expanding its presence within the electronic music scene."
  },

  // SOBRE KATDOG
  conoce: {
    es: "Conocé a KatDog",
    en: "Meet KatDog"
  },
  presentacion: {
    es: "KatDog es una dupla de DJs originaria de Salta, formada por Tribi Bernel y Lautaro Latorre. Su identidad nace de la combinación de dos personalidades opuestas, representadas por el gato y el perro, y de una pasión compartida por la música electrónica.",
    en: "KatDog is a DJ duo from Salta, formed by Tribi Bernel and Lautaro Latorre. Their identity comes from the combination of two opposite personalities, represented by the cat and the dog, and their shared passion for electronic music."
  },
  historia: {
    es: "Lo que comenzó como dos proyectos individuales se transformó en una propuesta musical conjunta, donde sus diferentes gustos e influencias encontraron un punto en común. Desde entonces, construyeron un estilo propio que busca generar experiencias, conectar personas y convertir cada presentación en un encuentro.",
    en: "What began as two individual projects became a joint musical project, where their different tastes and influences found common ground. Since then, they have developed their own style, aiming to create experiences, connect people, and turn every performance into a shared encounter."
  },
  objetivo: {
    es: "Con sus raíces en Salta y la mirada puesta en nuevos escenarios, KatDog busca llevar su música a distintos lugares, compartir su identidad y seguir construyendo una comunidad alrededor de la música.",
    en: "With their roots in Salta and their sights set on new stages, KatDog aims to take their music to different places, share their identity, and continue building a community around music."
  },

  // MÚSICA
  etiquetaMusica: {
    es: "KATDOG / SOUND ARCHIVE",
    en: "KATDOG / SOUND ARCHIVE"
  },
  tituloMusica: {
    es: "Música",
    en: "Music"
  },
  introMusica: {
    es: "Sets, mezclas y sonidos de KatDog. Un espacio para escuchar y explorar su universo musical.",
    en: "Sets, mixes and sounds by KatDog. A space to listen and explore its musical universe."
  },
  liveSet: {
    es: "Live Set",
    en: "Live Set"
  },
  videoYoutube: {
    es: "VIDEO / YOUTUBE",
    en: "VIDEO / YOUTUBE"
  },
  descripcionLive: {
    es: "Una selección musical para escuchar y disfrutar.",
    en: "A musical selection to listen to and enjoy."
  },
  soundtrack: {
    es: "Soundtrack",
    en: "Soundtrack"
  },
  soundcloud: {
    es: "SOUND / SOUNDCLOUD",
    en: "SOUND / SOUNDCLOUD"
  },
  descripcionSoundtrack: {
    es: "KatDog — Roll & Go 22-02-26",
    en: "KatDog — Roll & Go 22-02-26"
  },

  // EN VIVO
  tituloEnVivo: {
    es: "En vivo",
    en: "Live"
  },
  katdogEnAccion: {
    es: "KATDOG EN ACCIÓN",
    en: "KATDOG IN ACTION"
  },
  errorVideo: {
    es: "Tu navegador no puede reproducir este video.",
    en: "Your browser cannot play this video."
  },

  // GALERÍA
  tituloGaleria: {
    es: "GALERÍA",
    en: "GALLERY"
  },
  fraseGaleria: {
    es: "EL PERRO Y EL GATO NO SE QUEDAN QUIETOS",
    en: "THE DOG AND THE CAT NEVER STAY STILL"
  },
  fotosKatdog: {
    es: "Fotos de KatDog",
    en: "Photos of KatDog"
  },
  fotosAnteriores: {
    es: "Fotos anteriores",
    en: "Previous photos"
  },
  fotosSiguientes: {
    es: "Fotos siguientes",
    en: "Next photos"
  },
  fotoPresentacion: {
    es: "KatDog en una presentación",
    en: "KatDog performing"
  },
  fotoMomento: {
    es: "KatDog compartiendo un momento",
    en: "KatDog sharing a moment"
  },
  fotoCabina: {
    es: "KatDog detrás de la cabina",
    en: "KatDog behind the DJ booth"
  },
  fotoAccion: {
    es: "KatDog en acción",
    en: "KatDog in action"
  },
  fotoIntegrantes: {
    es: "Integrantes de KatDog",
    en: "KatDog members"
  },

  // CONTACTO Y FORMULARIO
  bookingConsultas: {
    es: "Booking y consultas",
    en: "Booking and inquiries"
  },
  preguntaContacto: {
    es: "¿Querés que toquemos en tu fiesta o tenés una propuesta?",
    en: "Would you like us to play at your event, or do you have a proposal?"
  },
  mail: {
    es: "Mail:",
    en: "Email:"
  },
  instagram: {
    es: "Instagram:",
    en: "Instagram:"
  },
  visitarInstagram: {
    es: "Visitar Instagram de KatDog",
    en: "Visit KatDog on Instagram"
  },
  escribinos: {
    es: "Escribinos",
    en: "Get in touch"
  },
  nombre: {
    es: "Nombre",
    en: "Name"
  },
  email: {
    es: "Email",
    en: "Email"
  },
  motivo: {
    es: "Motivo",
    en: "Subject"
  },
  elegirOpcion: {
    es: "Elegí una opción",
    en: "Choose an option"
  },
  prensa: {
    es: "Prensa",
    en: "Press"
  },
  colaboracion: {
    es: "Colaboración",
    en: "Collaboration"
  },
  otro: {
    es: "Otro",
    en: "Other"
  },
  fechaEvento: {
    es: "Fecha del evento",
    en: "Event date"
  },
  mensaje: {
    es: "Mensaje",
    en: "Message"
  },
  enviarMensaje: {
    es: "Enviar mensaje",
    en: "Send message"
  },

  // COOKIES
  cookiesTitulo: {
    es: "Usamos cookies",
    en: "We use cookies"
  },
  cookiesTexto: {
    es: "Utilizamos cookies para recordar tus preferencias y mejorar tu experiencia.",
    en: "We use cookies to remember your preferences and improve your experience."
  },
  rechazar: {
    es: "Rechazar",
    en: "Reject"
  },
  aceptar: {
    es: "Aceptar",
    en: "Accept"
  },

  // FOOTER
  derechos: {
    es: "© 2026 KatDog. Todos los derechos reservados.",
    en: "© 2026 KatDog. All rights reserved."
  }
};


/* =========================================================
   TRADUCCIÓN DE FRASES COMPLETAS
   ========================================================= */

const textos = {

  // GALERÍA
  "KATDOG / DETRÁS DEL SONIDO":
    "KATDOG / BEHIND THE SOUND",

  "EL PERRO Y EL GATO NO SE QUEDAN QUIETOS":
    "THE DOG AND THE CAT NEVER STAY STILL",

  // EN VIVO
  "KATDOG / LIVE EXPERIENCES":
    "KATDOG / LIVE EXPERIENCES",

  "KATDOG EN ACCIÓN":
    "KATDOG IN ACTION",

  "LIVE SESSION":
    "LIVE SESSION",

  "LIVE SETS / 001—004":
    "LIVE SETS / 001—004",

  "Tu navegador no puede reproducir este video.":
    "Your browser cannot play this video.",

  // CONTACTO
  "Booking y consultas":
    "Booking and inquiries",

  "¿Querés que toquemos en tu fiesta o tenés una propuesta?":
    "Would you like us to play at your event, or do you have a proposal?",

  "Mail:":
    "Email:",

  "Escribinos":
    "Get in touch",

  "Elegí una opción":
    "Choose an option",

  "Prensa":
    "Press",

  "Colaboración":
    "Collaboration",

  "Otro":
    "Other"
};


/* =========================================================
   TRADUCCIÓN DE ATRIBUTOS HTML
   ========================================================= */

const atributos = {

  "Fotos de KatDog":
    "Photos of KatDog",

  "El gato y el perro de KatDog":
    "The KatDog cat and dog",

  "KatDog en una presentación":
    "KatDog performing",

  "KatDog compartiendo un momento":
    "KatDog sharing a moment",

  "KatDog detrás de la cabina":
    "KatDog behind the DJ booth",

  "KatDog en acción":
    "KatDog in action",

  "Integrantes de KatDog":
    "KatDog members",

  "Fotos anteriores":
    "Previous photos",

  "Fotos siguientes":
    "Next photos",

  "Visitar Instagram de KatDog":
    "Visit KatDog on Instagram",

  "Abrir menú":
    "Open menu",

  "Principal":
    "Main navigation",

  "Activar o desactivar movimiento":
    "Enable or disable motion"
};


/* =========================================================
   TÍTULOS DE LAS PÁGINAS
   ========================================================= */

const titulos = {

  es: {
    inicio: "Inicio | KatDog",
    katdog: "Sobre KatDog | KatDog",
    trayectoria: "Trayectoria | KatDog",
    musica: "Música | KatDog",
    galeria: "Galería | KatDog",
    envivo: "En vivo | KatDog",
    contacto: "Contacto | KatDog"
  },

  en: {
    inicio: "Home | KatDog",
    katdog: "About KatDog | KatDog",
    trayectoria: "Career | KatDog",
    musica: "Music | KatDog",
    galeria: "Gallery | KatDog",
    envivo: "Live | KatDog",
    contacto: "Contact | KatDog"
  }

};


/* =========================================================
   DETECTAR PÁGINA ACTUAL
   ========================================================= */

function obtenerPaginaActual() {

  const ruta = window.location.pathname.toLowerCase();

  if (ruta.includes("trayectoria")) return "trayectoria";
  if (ruta.includes("katdog")) return "katdog";
  if (ruta.includes("musica")) return "musica";
  if (ruta.includes("galeria")) return "galeria";

  if (
    ruta.includes("en-vivo") ||
    ruta.includes("envivo")
  ) {
    return "envivo";
  }

  if (ruta.includes("contacto")) return "contacto";

  return "inicio";
}


/* =========================================================
   ACTUALIZAR TÍTULO
   ========================================================= */

function actualizarTitulo(idioma) {

  const pagina = obtenerPaginaActual();

  if (titulos[idioma] && titulos[idioma][pagina]) {
    document.title = titulos[idioma][pagina];
  }

}


/* =========================================================
   TRADUCIR ELEMENTOS CON data-i18n
   ========================================================= */

function traducirElementos(contenedor, idioma) {

  const elementos = [];

  if (
    contenedor.nodeType === Node.ELEMENT_NODE &&
    contenedor.hasAttribute("data-i18n")
  ) {
    elementos.push(contenedor);
  }

  if (contenedor.querySelectorAll) {
    elementos.push(
      ...contenedor.querySelectorAll("[data-i18n]")
    );
  }

  elementos.forEach(elemento => {

    const clave = elemento.dataset.i18n;
    const traduccion = traducciones[clave];

    if (!traduccion || !traduccion[idioma]) return;

    // No reemplazar elementos que contienen HTML interno.
    if (elemento.children.length > 0) return;

    elemento.textContent = traduccion[idioma];

  });

}


/* =========================================================
   TRADUCIR TEXTOS NORMALES
   ========================================================= */

function traducirTextos(contenedor, idioma) {

  const mapa = idioma === "en"
    ? textos
    : Object.fromEntries(
        Object.entries(textos).map(
          ([es, en]) => [en, es]
        )
      );

  const walker = document.createTreeWalker(
    contenedor,
    NodeFilter.SHOW_TEXT
  );

  const nodos = [];

  while (walker.nextNode()) {
    nodos.push(walker.currentNode);
  }

  nodos.forEach(nodo => {

    const original = nodo.nodeValue;
    const texto = original.trim();

    if (!texto) return;

    const padre = nodo.parentElement;

    if (
      !padre ||
      ["SCRIPT", "STYLE", "NOSCRIPT"].includes(padre.tagName)
    ) {
      return;
    }

    if (!Object.prototype.hasOwnProperty.call(mapa, texto)) {
      return;
    }

    const inicio = original.indexOf(texto);
    const final = inicio + texto.length;

    nodo.nodeValue =
      original.slice(0, inicio) +
      mapa[texto] +
      original.slice(final);

  });

}


/* =========================================================
   TRADUCIR ATRIBUTOS
   ========================================================= */

function traducirAtributos(contenedor, idioma) {

  const mapa = idioma === "en"
    ? atributos
    : Object.fromEntries(
        Object.entries(atributos).map(
          ([es, en]) => [en, es]
        )
      );

  const elementos = [];

  if (contenedor.nodeType === Node.ELEMENT_NODE) {
    elementos.push(contenedor);
  }

  if (contenedor.querySelectorAll) {
    elementos.push(
      ...contenedor.querySelectorAll(
        "[alt], [aria-label], [placeholder], [title]"
      )
    );
  }

  elementos.forEach(elemento => {

    ["alt", "aria-label", "placeholder", "title"].forEach(nombre => {

      if (!elemento.hasAttribute(nombre)) return;

      const valor = elemento.getAttribute(nombre);

      if (Object.prototype.hasOwnProperty.call(mapa, valor)) {
        elemento.setAttribute(nombre, mapa[valor]);
      }

    });

  });

}


/* =========================================================
   TRADUCIR ATRIBUTOS PERSONALIZADOS
   ========================================================= */

function traducirAtributosPersonalizados(contenedor, idioma) {

  const elementos = [];

  if (contenedor.nodeType === Node.ELEMENT_NODE) {
    elementos.push(contenedor);
  }

  if (contenedor.querySelectorAll) {
    elementos.push(
      ...contenedor.querySelectorAll(
        "[data-i18n-alt], [data-i18n-aria-label]"
      )
    );
  }

  elementos.forEach(elemento => {

    // ALT DE IMÁGENES
    const claveAlt = elemento.dataset.i18nAlt;

    if (claveAlt && traducciones[claveAlt]) {
      elemento.setAttribute(
        "alt",
        traducciones[claveAlt][idioma]
      );
    }

    // ARIA-LABEL
    const claveAria = elemento.dataset.i18nAriaLabel;

    if (claveAria && traducciones[claveAria]) {
      elemento.setAttribute(
        "aria-label",
        traducciones[claveAria][idioma]
      );
    }

  });

}


/* =========================================================
   ACTUALIZAR BOTONES DE IDIOMA
   ========================================================= */

function actualizarBotonesIdioma(idioma) {

  document.querySelectorAll("[data-language]").forEach(boton => {

    const activo = boton.dataset.language === idioma;

    boton.classList.toggle("active", activo);

    boton.setAttribute(
      "aria-pressed",
      activo ? "true" : "false"
    );

  });

}


/* =========================================================
   APLICAR TODAS LAS TRADUCCIONES
   ========================================================= */

function aplicarTraducciones(contenedor = document) {

  const idioma = window.idiomaActual || "es";

  traducirElementos(contenedor, idioma);
  traducirTextos(contenedor, idioma);
  traducirAtributos(contenedor, idioma);
  traducirAtributosPersonalizados(contenedor, idioma);

}


/* =========================================================
   CAMBIAR IDIOMA
   ========================================================= */

function cambiarIdioma(idioma) {

  if (idioma !== "es" && idioma !== "en") return;

  window.idiomaActual = idioma;

  document.documentElement.lang = idioma;

  aplicarTraducciones(document);

  actualizarTitulo(idioma);
  actualizarBotonesIdioma(idioma);

  try {
    localStorage.setItem("idiomaKatDog", idioma);
  } catch (error) {
    console.warn("No se pudo guardar el idioma:", error);
  }

}


/* =========================================================
   EVENTO DE LOS BOTONES ES / EN
   ========================================================= */

document.addEventListener("click", evento => {

  const boton = evento.target.closest("[data-language]");

  if (!boton) return;

  cambiarIdioma(boton.dataset.language);

});


/* =========================================================
   OBSERVAR CONTENIDO DINÁMICO
   ========================================================= */

function observarContenidoDinamico() {

  if (!document.body) return;

  const observador = new MutationObserver(cambios => {

    cambios.forEach(cambio => {

      cambio.addedNodes.forEach(nodo => {

        if (nodo.nodeType !== Node.ELEMENT_NODE) return;

        aplicarTraducciones(nodo);

      });

    });

  });

  observador.observe(document.body, {
    childList: true,
    subtree: true
  });

}


/* =========================================================
   INICIAR SISTEMA DE IDIOMAS
   ========================================================= */

function iniciarIdiomas() {

  let idiomaGuardado = "es";

  try {
    idiomaGuardado =
      localStorage.getItem("idiomaKatDog") || "es";
  } catch (error) {
    console.warn("No se pudo recuperar el idioma:", error);
  }

  if (
    idiomaGuardado !== "es" &&
    idiomaGuardado !== "en"
  ) {
    idiomaGuardado = "es";
  }

  cambiarIdioma(idiomaGuardado);

  observarContenidoDinamico();

}


/* =========================================================
   EJECUTAR CUANDO EL DOCUMENTO ESTÉ DISPONIBLE
   ========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    iniciarIdiomas
  );

} else {

  iniciarIdiomas();

}


/* =========================================================
   FUNCIONES DISPONIBLES PARA OTROS ARCHIVOS
   ========================================================= */

window.aplicarTraducciones = aplicarTraducciones;
window.cambiarIdioma = cambiarIdioma;
```




