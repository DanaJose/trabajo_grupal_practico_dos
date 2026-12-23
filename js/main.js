
// =========================================================
// main.js: funciones comunes a todas las páginas
// =========================================================

// Guardar la ubicación de este archivo para encontrar galeria.js

const rutaMain = document.currentScript ? document.currentScript.src : null;

// Estado general del movimiento
let movimientoPausado = false;


// ---------- 1. Marcar la página activa en el menú ----------

function marcarPaginaActiva() {

  const limpiar = ruta => ruta.replace(/index\.html$/, "");

  const paginaActual = limpiar(location.pathname);

  document
    .querySelectorAll(".navbar .nav-link[href], .navbar .dropdown-item[href]")
    .forEach(enlace => {

      if (enlace.getAttribute("href") === "#") return;

      if (limpiar(enlace.pathname) === paginaActual) {

        enlace.classList.add("active");
        enlace.setAttribute("aria-current", "page");

        const menu = enlace.closest(".dropdown");

        if (menu) {
          menu.querySelector(".dropdown-toggle")?.classList.add("active");
        }
      }
    });
}


// ---------- 2. Controlar video de fondo ----------

function controlarVideo() {

  const video = document.querySelector(".video-fondo-global");

  if (!video) return;

  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.autoplay = true;
  video.playsInline = true;

  video.setAttribute("muted", "");
  video.setAttribute("autoplay", "");
  video.setAttribute("loop", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");

  let inicioAplicado = false;

  function reproducirVideo() {

    if (movimientoPausado) return;
    if (document.visibilityState === "hidden") return;
    if (video.readyState < 1) return;

    if (!inicioAplicado) {

      if (video.duration > 5) {
        video.currentTime = 5;
      }

      inicioAplicado = true;
    }

    if (!video.paused && !video.ended) return;

    const intento = video.play();

    if (intento !== undefined) {
      intento.catch(error => {
        console.log("El navegador bloqueó la reproducción:", error);
      });
    }
  }

  video.addEventListener("loadedmetadata", reproducirVideo);
  video.addEventListener("loadeddata", reproducirVideo);
  video.addEventListener("canplay", reproducirVideo);

  reproducirVideo();

  document.addEventListener("visibilitychange", () => {

    if (document.visibilityState === "visible") {
      reproducirVideo();
    }

  });

  window.addEventListener("pageshow", reproducirVideo);

  document.addEventListener("touchstart", reproducirVideo, {
    once: true,
    passive: true
  });

  document.addEventListener("click", reproducirVideo, {
    once: true
  });
}


// ---------- 3. Cursor personalizado ----------

function activarCursorPersonalizado() {

  if (!window.matchMedia("(hover: hover)").matches) return;

  const cursor = document.createElement("div");

  cursor.classList.add("cursor-punto");
  cursor.style.opacity = "0";

  document.body.appendChild(cursor);

  document.body.classList.add("cursor-activo");

  document.addEventListener("mousemove", evento => {

    cursor.style.left = evento.clientX + "px";
    cursor.style.top = evento.clientY + "px";
    cursor.style.opacity = "1";

  });

  document.documentElement.addEventListener("mouseleave", () => {

    cursor.style.opacity = "0";

  });
}


// ---------- 4. Cargar galeria.js cuando sea necesario ----------

let promesaGaleriaJS = null;

function cargarJavaScriptGaleria() {

  if (typeof window.inicializarGaleria === "function") {
    return Promise.resolve();
  }

  if (promesaGaleriaJS) {
    return promesaGaleriaJS;
  }

  if (!rutaMain) {
    return Promise.reject(
      new Error("No se pudo encontrar la ubicación de main.js")
    );
  }

  const rutaGaleriaJS = new URL("galeria.js", rutaMain).href;

  promesaGaleriaJS = new Promise((resolve, reject) => {

    const script = document.createElement("script");

    script.src = rutaGaleriaJS;
    script.onload = resolve;

    script.onerror = () => {
      promesaGaleriaJS = null;
      reject(new Error("No se pudo cargar galeria.js"));
    };

    document.body.appendChild(script);

  });

  return promesaGaleriaJS;
}


// ---------- 5. Cargar una página dentro de Inicio ----------

async function cargarSeccion(destino, ruta, clase) {

  try {

    const respuesta = await fetch(ruta);

    if (!respuesta.ok) {
      throw new Error("No se pudo encontrar " + ruta);
    }

    const html = await respuesta.text();

    const documento = new DOMParser().parseFromString(
      html,
      "text/html"
    );

    const principal = documento.querySelector("main");

    if (!principal) {
      throw new Error("No se encontró el contenido principal");
    }

    const bloque = document.createElement("div");

    bloque.className = clase;

    const copia = document.importNode(principal, true);

    // Corregir rutas de imágenes, videos y otros archivos

    copia.querySelectorAll("[src]").forEach(elemento => {

      const rutaArchivo = elemento.getAttribute("src");

      if (
        rutaArchivo &&
        !rutaArchivo.startsWith("http") &&
        !rutaArchivo.startsWith("data:") &&
        !rutaArchivo.startsWith("blob:")
      ) {

        elemento.setAttribute(
          "src",
          new URL(rutaArchivo, respuesta.url).href
        );
      }
    });

    // Corregir rutas de enlaces

    copia.querySelectorAll("a[href]").forEach(enlace => {

      const rutaEnlace = enlace.getAttribute("href");

      if (
        rutaEnlace &&
        !rutaEnlace.startsWith("#") &&
        !rutaEnlace.startsWith("http") &&
        !rutaEnlace.startsWith("mailto:") &&
        !rutaEnlace.startsWith("tel:") &&
        !rutaEnlace.startsWith("javascript:")
      ) {

        enlace.setAttribute(
          "href",
          new URL(rutaEnlace, respuesta.url).href
        );
      }
    });

    // Insertar el contenido

    bloque.append(...copia.childNodes);

    destino.replaceChildren(bloque);

    // Inicializar la galería después de insertarla en Inicio

    if (clase === "pagina-galeria") {

      await cargarJavaScriptGaleria();

      window.inicializarGaleria(bloque);
    }

    return bloque;

  } catch (error) {

    console.error("Error al cargar la sección:", error);

    destino.textContent = "No pudimos cargar esta sección. ";

    const enlace = document.createElement("a");

    enlace.href = ruta;
    enlace.textContent = "Visitar la página";

    destino.appendChild(enlace);

    return destino;
  }
}


// ---------- 6. Cargar secciones progresivamente al hacer scroll ----------

function cargarSeccionesAlScroll() {

  const portada = document.querySelector(".hero-inicio");

  if (!portada) return;

  const secciones = [

    {
      id: "musica-contenido",
      ruta: "musica/index.html",
      clase: "pagina-musica"
    },

    {
      id: "galeria-contenido",
      ruta: "galeria/index.html",
      clase: "pagina-galeria"
    },

    {
      id: "contacto-contenido",
      ruta: "contacto/index.html",
      clase: "pagina-contacto"
    }

  ];

  let indice = 0;
  let cargando = false;

  let elementoAnterior = portada;

  async function detectarScroll() {

    if (cargando || indice >= secciones.length) return;

    const finalAnterior = elementoAnterior.getBoundingClientRect().bottom;

    if (finalAnterior <= window.innerHeight + 300) {

      cargando = true;

      const seccion = secciones[indice];

      const destino = document.getElementById(seccion.id);

      if (!destino) {

        console.error("No se encontró el contenedor:", seccion.id);

        indice++;
        cargando = false;

        return;
      }

      elementoAnterior = await cargarSeccion(
        destino,
        seccion.ruta,
        seccion.clase
      );

      indice++;

      cargando = false;

      requestAnimationFrame(detectarScroll);
    }
  }

  window.addEventListener("scroll", detectarScroll, {
    passive: true
  });

  window.addEventListener("resize", detectarScroll);

  detectarScroll();
}


// ---------- 7. Cinta animada KatDog ----------

function iniciarCinta() {

  const cinta = document.querySelector(".cinta-katdog");
  const contenido = document.querySelector(".cinta-katdog-contenido");

  if (!cinta || !contenido) return;

  if (contenido.dataset.duplicado === "true") return;

  const textoOriginal = contenido.innerHTML;

  while (contenido.scrollWidth < window.innerWidth * 6) {
    contenido.innerHTML += textoOriginal;
  }

  contenido.dataset.duplicado = "true";

  let posicion = 0;

  const velocidad = 0.5;

  function moverCinta() {

    if (!movimientoPausado) {

      posicion -= velocidad;

      const mitad = contenido.scrollWidth / 2;

      if (Math.abs(posicion) >= mitad) {
        posicion = 0;
      }

      contenido.style.transform = `translateX(${posicion}px)`;
    }

    requestAnimationFrame(moverCinta);
  }

  moverCinta();
}


// ---------- 8. Aviso de cookies ----------

function iniciarAvisoCookies() {

  const aviso = document.getElementById("avisoCookies");
  const aceptar = document.getElementById("aceptarCookies");
  const rechazar = document.getElementById("rechazarCookies");

  if (!aviso || !aceptar || !rechazar) return;

  const eleccion = localStorage.getItem("katdogCookies");

  if (eleccion) {
    aviso.hidden = true;
    return;
  }

  aviso.hidden = false;

  aceptar.addEventListener("click", () => {

    localStorage.setItem("katdogCookies", "aceptadas");

    aviso.hidden = true;

  });

  rechazar.addEventListener("click", () => {

    localStorage.setItem("katdogCookies", "rechazadas");

    aviso.hidden = true;

  });

}


// ---------- 9. Control de movimiento ----------

function iniciarControlMovimiento() {

  const boton = document.getElementById("toggleMovimiento");
  const icono = document.getElementById("iconoMovimiento");
  const video = document.querySelector(".video-fondo-global");

  if (!boton || !icono) return;

  icono.textContent = "Ⅱ";

  boton.setAttribute("aria-pressed", "false");
  boton.setAttribute("aria-label", "Pausar todo");

  boton.addEventListener("click", () => {

    movimientoPausado = !movimientoPausado;

    document.body.classList.toggle(
      "movimiento-pausado",
      movimientoPausado
    );

    if (movimientoPausado) {

      icono.textContent = "⏻";

      boton.setAttribute("aria-pressed", "true");
      boton.setAttribute("aria-label", "Reanudar movimiento");

      if (video) {
        video.pause();
      }

    } else {

      icono.textContent = "Ⅱ";

      boton.setAttribute("aria-pressed", "false");
      boton.setAttribute("aria-label", "Pausar todo");

      if (video) {
        video.play().catch(error => {
          console.log("No se pudo reanudar el video:", error);
        });
      }

    }

  });

}


// ---------- 10. Iniciar funciones al cargar la página ----------

document.addEventListener("DOMContentLoaded", () => {

  marcarPaginaActiva();

  controlarVideo();

  activarCursorPersonalizado();

  cargarSeccionesAlScroll();

  iniciarCinta();

  iniciarControlMovimiento();

  iniciarAvisoCookies();

});

