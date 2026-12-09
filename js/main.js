
 // =========================================================
 // main.js: funciones comunes a todas las páginas
 // =========================================================


// ---------- 1. Marcar la página activa en el menú ----------

function marcarPaginaActiva() {

  // Quita index.html del final de la ruta
  const limpiar = ruta => ruta.replace(/index\.html$/, "");

  const paginaActual = limpiar(location.pathname);

  document
    .querySelectorAll(".navbar .nav-link[href], .navbar .dropdown-item[href]")
    .forEach(enlace => {

      // Saltea los botones de los desplegables
      if (enlace.getAttribute("href") === "#") return;

      if (limpiar(enlace.pathname) === paginaActual) {

        enlace.classList.add("active");
        enlace.setAttribute("aria-current", "page");

        // También marca el botón del desplegable
        const menu = enlace.closest(".dropdown");

        if (menu) {
          menu.querySelector(".dropdown-toggle").classList.add("active");
        }
      }
    });
}


// ---------- 2. Video de fondo de la portada ----------

function controlarVideo() {

const video = document.querySelector(".video-fondo-global");

  if (!video) return;

  const botonVideo = document.getElementById("btnVideo");

  // Si la persona prefiere menos movimiento,
  // el video comienza pausado
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    video.pause();

    if (botonVideo) {
      botonVideo.textContent = "Reproducir video";
    }
  }

  if (!botonVideo) return;

  botonVideo.addEventListener("click", () => {

    if (video.paused) {

      video.play();
      botonVideo.textContent = "Pausar video";

    } else {

      video.pause();
      botonVideo.textContent = "Reproducir video";

    }
  });
}


// ---------- 3. Cursor personalizado ----------

function activarCursorPersonalizado() {

  // Solo funciona en dispositivos con mouse
  if (!window.matchMedia("(hover: hover)").matches) return;

  const cursor = document.createElement("div");

  cursor.classList.add("cursor-punto");
  cursor.style.opacity = "0";

  document.body.appendChild(cursor);

  document.body.classList.add("cursor-activo");

  // Sigue el movimiento del mouse
  document.addEventListener("mousemove", evento => {

    cursor.style.left = evento.clientX + "px";
    cursor.style.top = evento.clientY + "px";
    cursor.style.opacity = "1";

  });

  // Oculta el punto cuando el mouse sale de la ventana
  document.documentElement.addEventListener("mouseleave", () => {

    cursor.style.opacity = "0";

  });
}


// ---------- 4. Cargar una página dentro de Inicio ----------

async function cargarSeccion(destino, ruta, clase) {

  try {

    // Buscamos el archivo HTML
    const respuesta = await fetch(ruta);

    if (!respuesta.ok) {
      throw new Error("No se pudo encontrar " + ruta);
    }

    const html = await respuesta.text();

    // Convertimos el HTML en un documento
    const documento = new DOMParser().parseFromString(
      html,
      "text/html"
    );

    // Buscamos el contenido principal
    const principal = documento.querySelector("main");

    if (!principal) {
      throw new Error("No se encontró el contenido principal");
    }

    // Creamos un contenedor
    const bloque = document.createElement("div");

    bloque.className = clase;

    // Copiamos el contenido
    const copia = document.importNode(principal, true);

    // Corregimos las rutas de imágenes y videos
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

    // Corregimos también las rutas de enlaces
    copia.querySelectorAll("a[href]").forEach(enlace => {

      const rutaEnlace = enlace.getAttribute("href");

      if (
        rutaEnlace &&
        !rutaEnlace.startsWith("#") &&
        !rutaEnlace.startsWith("http") &&
        !rutaEnlace.startsWith("mailto:") &&
        !rutaEnlace.startsWith("tel:")
      ) {

        enlace.setAttribute(
          "href",
          new URL(rutaEnlace, respuesta.url).href
        );
      }
    });

    // Insertamos el contenido en Inicio
    bloque.append(...copia.childNodes);

    destino.appendChild(bloque);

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


// ---------- 5. Cargar secciones progresivamente al hacer scroll ----------

function cargarSeccionesAlScroll() {

  const portada = document.querySelector(".hero-inicio");

  if (!portada) return;

  // Orden en el que aparecerán las páginas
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

  // La primera sección aparece después de la portada
  let elementoAnterior = portada;

  async function detectarScroll() {

    if (cargando || indice >= secciones.length) return;

    const finalAnterior = elementoAnterior.getBoundingClientRect().bottom;

    // Cuando la persona se acerca al final de la sección anterior
  if (finalAnterior <= 150) {

      cargando = true;

      const seccion = secciones[indice];

      const destino = document.getElementById(seccion.id);

      if (!destino) {

        console.error("No se encontró el contenedor:", seccion.id);

        indice++;
        cargando = false;

        return;
      }

      // Cargamos la siguiente página
      elementoAnterior = await cargarSeccion(
        destino,
        seccion.ruta,
        seccion.clase
      );

      indice++;

      cargando = false;

      // Comprueba si la siguiente sección también debe cargarse
      detectarScroll();
    }
  }

  window.addEventListener("scroll", detectarScroll, {
    passive: true
  });

  // Comprueba también al entrar en Inicio
  detectarScroll();
}


// ---------- 6. Arranque de las funciones ----------

marcarPaginaActiva();

controlarVideo();

activarCursorPersonalizado();

cargarSeccionesAlScroll();
// ---------- CINTA KATDOG ----------
function iniciarCinta() {
  const cinta = document.querySelector(".cinta-katdog");
  const contenido = document.querySelector(".cinta-katdog-contenido");

  if (!cinta || !contenido) return;

  // Evita duplicar el contenido si la función se ejecuta otra vez
  if (contenido.dataset.duplicado === "true") return;

  const textoOriginal = contenido.innerHTML;

  // Repite el texto varias veces para cubrir todo el recorrido
  while (contenido.scrollWidth < window.innerWidth * 6) {
    contenido.innerHTML += textoOriginal;
  }

  contenido.dataset.duplicado = "true";

  let posicion = 0;
  const velocidad = 0.5; // Cuanto más alto, más rápido

  function moverCinta() {
    posicion -= velocidad;

    const mitad = contenido.scrollWidth / 2;

    if (Math.abs(posicion) >= mitad) {
      posicion = 0;
    }

    contenido.style.transform = `translateX(${posicion}px)`;

    requestAnimationFrame(moverCinta);
  }

  moverCinta();
}

document.addEventListener("DOMContentLoaded", iniciarCinta);