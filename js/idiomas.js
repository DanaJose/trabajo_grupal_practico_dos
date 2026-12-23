
/* =========================================================
   idiomas.js — KatDog
   Sistema de traducción Español / Inglés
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

  // TRAYECTORIA
  perfil: {
    es: "Perfil",
    en: "Profile"
  },
  tituloTrayectoria: {
    es: "Trayectoria",
    en: "Career"
  },
  recorrido: {
    es: "Recorrido",
    en: "Journey"
  },
  anosMusica: {
    es: "Años de música",
    en: "Years of music"
  },
  anosElectronica: {
    es: "Años de música electrónica",
    en: "Years of electronic music"
  },
  textoRecorrido: {
    es: "Un recorrido por la historia musical de KatDog.",
    en: "A journey through KatDog's musical history."
  },
  estilo: {
    es: "Estilo",
    en: "Style"
  },
  textoEstilo1: {
    es: "Una identidad musical propia.",
    en: "A distinctive musical identity."
  },
  textoEstilo2: {
    es: "Una propuesta que combina sonidos y experiencias.",
    en: "A proposal that combines sounds and experiences."
  },
  presentaciones: {
    es: "Presentaciones",
    en: "Performances"
  },
  textoPresentaciones1: {
    es: "KatDog comparte su música en distintos escenarios.",
    en: "KatDog shares its music on different stages."
  },
  textoPresentaciones2: {
    es: "Cada presentación es una experiencia diferente.",
    en: "Every performance is a different experience."
  },

  // PÁGINA SOBRE KATDOG
  conoce: {
    es: "Conocé a KatDog",
    en: "Meet KatDog"
  },
  presentacion: {
    es: "Presentación",
    en: "Introduction"
  },
  historia: {
    es: "Historia",
    en: "History"
  },
  objetivo: {
    es: "Objetivo",
    en: "Purpose"
  },

  // DERECHOS
  derechos: {
    es: "© 2026 KatDog. Todos los derechos reservados.",
    en: "© 2026 KatDog. All rights reserved."
  }
};


/* =========================================================
   TRADUCCIÓN DE TEXTOS
   Para frases que no utilizan data-i18n.
   ========================================================= */

const textos = {

  // MÚSICA
  "KATDOG / SOUND ARCHIVE":
    "KATDOG / SOUND ARCHIVE",

  "Sets, mezclas y sonidos de KatDog. Un espacio para escuchar y explorar su universo musical.":
    "Sets, mixes and sounds by KatDog. A space to listen and explore its musical universe.",

  "Live Set":
    "Live Set",

  "VIDEO / YOUTUBE":
    "VIDEO / YOUTUBE",

  "Una selección musical para escuchar y disfrutar.":
    "A musical selection to listen to and enjoy.",

  "Soundtrack":
    "Soundtrack",

  "SOUND / SOUNDCLOUD":
    "SOUND / SOUNDCLOUD",

  "KatDog — Roll & Go 22-02-26":
    "KatDog — Roll & Go 22-02-26",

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

  "Nombre":
    "Name",

  "Email":
    "Email",

  "Motivo":
    "Subject",

  "Elegí una opción":
    "Choose an option",

  "Booking":
    "Booking",

  "Prensa":
    "Press",

  "Colaboración":
    "Collaboration",

  "Otro":
    "Other",

  "Fecha del evento":
    "Event date",

  "Mensaje":
    "Message",

  "Enviar mensaje":
    "Send message"
};


/* =========================================================
   ATRIBUTOS HTML
   Traducción de textos alternativos y accesibilidad.
   ========================================================= */

const atributos = {

  "Fotos de KatDog":
    "Photos of KatDog",

  "Fotos anteriores":
    "Previous photos",

  "Fotos siguientes":
    "Next photos",

  "Visitar Instagram de KatDog":
    "Visit KatDog on Instagram",

  "KatDog en una presentación":
    "KatDog performing",

  "KatDog compartiendo un momento":
    "KatDog sharing a moment",

  "KatDog detrás de la cabina":
    "KatDog behind the DJ booth",

  "KatDog en acción":
    "KatDog in action",

  "Integrantes de KatDog":
    "KatDog members"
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
  if (ruta.includes("en-vivo") || ruta.includes("envivo")) return "envivo";
  if (ruta.includes("contacto")) return "contacto";

  return "inicio";
}


/* =========================================================
   TRADUCIR TÍTULO
   ========================================================= */

function actualizarTitulo(idioma) {

  const pagina = obtenerPaginaActual();
  const titulo = titulos[idioma][pagina];

  if (titulo) {
    document.title = titulo;
  }
}


/* =========================================================
   TRADUCIR ELEMENTOS CON data-i18n
   ========================================================= */

function traducirElementos(contenedor, idioma) {

  const elementos = contenedor.querySelectorAll
    ? contenedor.querySelectorAll("[data-i18n]")
    : [];

  elementos.forEach(elemento => {

    const clave = elemento.dataset.i18n;
    const traduccion = traducciones[clave];

    if (traduccion && traduccion[idioma]) {
      elemento.textContent = traduccion[idioma];
    }

  });

  // También contempla el propio contenedor.
  if (contenedor.nodeType === Node.ELEMENT_NODE &&
      contenedor.hasAttribute("data-i18n")) {

    const clave = contenedor.dataset.i18n;
    const traduccion = traducciones[clave];

    if (traduccion && traduccion[idioma]) {
      contenedor.textContent = traduccion[idioma];
    }
  }
}


/* =========================================================
   TRADUCIR NODOS DE TEXTO
   ========================================================= */

function traducirTextos(contenedor, idioma) {

  const mapa = idioma === "en"
    ? textos
    : Object.fromEntries(
        Object.entries(textos).map(([es, en]) => [en, es])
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

    if (nodo.parentElement &&
        ["SCRIPT", "STYLE", "NOSCRIPT"].includes(
          nodo.parentElement.tagName
        )) {
      return;
    }

    if (mapa[texto]) {

      const inicio = original.indexOf(texto);
      const final = inicio + texto.length;

      nodo.nodeValue =
        original.slice(0, inicio) +
        mapa[texto] +
        original.slice(final);
    }

  });
}


/* =========================================================
   TRADUCIR ATRIBUTOS
   alt, aria-label, placeholder y title.
   ========================================================= */

function traducirAtributos(contenedor, idioma) {

  const mapa = idioma === "en"
    ? atributos
    : Object.fromEntries(
        Object.entries(atributos).map(([es, en]) => [en, es])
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

    ["alt", "aria-label", "placeholder", "title"].forEach(atributo => {

      if (!elemento.hasAttribute(atributo)) return;

      const valor = elemento.getAttribute(atributo);

      if (mapa[valor]) {
        elemento.setAttribute(atributo, mapa[valor]);
      }

    });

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
   CREAR BOTONES ES / EN SI NO EXISTEN
   ========================================================= */

function crearBotonesIdioma() {

  const navbar = document.querySelector(".navbar-nav");

  if (!navbar) return;

  // Si ya existen los botones, no crear otros.
  if (document.querySelector("[data-language='es']") &&
      document.querySelector("[data-language='en']")) {
    return;
  }

  const contenedor = document.createElement("li");

  contenedor.className =
    "nav-item d-flex align-items-center gap-2 ms-lg-3";

  contenedor.innerHTML = `
    <button
      type="button"
      class="btn btn-sm"
      data-language="es"
      aria-label="Cambiar idioma a español">
      ES
    </button>

    <span aria-hidden="true">/</span>

    <button
      type="button"
      class="btn btn-sm"
      data-language="en"
      aria-label="Change language to English">
      EN
    </button>
  `;

  navbar.appendChild(contenedor);

}


/* =========================================================
   EVENTO DE LOS BOTONES DE IDIOMA
   ========================================================= */

document.addEventListener("click", evento => {

  const boton = evento.target.closest("[data-language]");

  if (!boton) return;

  cambiarIdioma(boton.dataset.language);

});


/* =========================================================
   OBSERVAR CONTENIDO DINÁMICO
   Permite traducir secciones que carga main.js.
   ========================================================= */

function observarContenidoDinamico() {

  if (!document.body) return;

  const observador = new MutationObserver(cambios => {

    const idioma = window.idiomaActual || "es";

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
   INICIO DEL SISTEMA
   ========================================================= */

function iniciarIdiomas() {

  crearBotonesIdioma();

  let idiomaGuardado = "es";

  try {
    idiomaGuardado =
      localStorage.getItem("idiomaKatDog") || "es";
  } catch (error) {
    console.warn("No se pudo recuperar el idioma:", error);
  }

  if (idiomaGuardado !== "es" && idiomaGuardado !== "en") {
    idiomaGuardado = "es";
  }

  cambiarIdioma(idiomaGuardado);

  observarContenidoDinamico();

}


// Ejecutar cuando el HTML esté disponible.
if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", iniciarIdiomas);

} else {

  iniciarIdiomas();

}


// Función disponible para main.js si necesita traducir
// manualmente una sección recién cargada.
window.aplicarTraducciones = aplicarTraducciones;
window.cambiarIdioma = cambiarIdioma;


