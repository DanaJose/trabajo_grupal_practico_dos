// =========================================================
// main.js: funciones comunes a todas las páginas
// =========================================================

// ---------- 1. Marcar la página activa en el menú ----------
function marcarPaginaActiva() {
  // Saca "index.html" del final, así "/trayectoria/" y "/trayectoria/index.html"
  // cuentan como la misma página
  const limpiar = ruta => ruta.replace(/index\.html$/, "");
  const paginaActual = limpiar(location.pathname);

  document
    .querySelectorAll(".navbar .nav-link[href], .navbar .dropdown-item[href]")
    .forEach(enlace => {
      // Los botones de los desplegables llevan href="#": se saltean
      if (enlace.getAttribute("href") === "#") return;

      // enlace.pathname es la ruta completa ya resuelta (por ejemplo "/trayectoria/"),
      // aunque en el HTML esté escrita como "../trayectoria/"
      if (limpiar(enlace.pathname) === paginaActual) {
        enlace.classList.add("active");
        enlace.setAttribute("aria-current", "page");

        // Si está dentro de un desplegable, también se marca el botón del desplegable
        const menu = enlace.closest(".dropdown");
        if (menu) menu.querySelector(".dropdown-toggle").classList.add("active");
      }
    });
}

// ---------- 2. Video de fondo de la portada ----------
function controlarVideo() {
  const video = document.querySelector(".hero-video");
  if (!video) return;   // en las otras páginas no hay video

  const botonVideo = document.getElementById("btnVideo");

  // Si la persona pidió menos movimiento en su sistema, el video arranca pausado
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.pause();
    if (botonVideo) botonVideo.textContent = "Reproducir video";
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

// ---------- 3. Cursor personalizado (el punto) ----------
function activarCursorPersonalizado() {
  // Solo en dispositivos con mouse; en celulares se deja el comportamiento táctil normal
  if (!window.matchMedia("(hover: hover)").matches) return;

  const cursor = document.createElement("div");
  cursor.classList.add("cursor-punto");
  cursor.style.opacity = "0";          // no se ve hasta que se mueva el mouse
  document.body.appendChild(cursor);

  // Recién ahora se oculta el cursor del sistema: si algo fallara antes,
  // la persona seguiría viendo su cursor normal
  document.body.classList.add("cursor-activo");

  document.addEventListener("mousemove", evento => {
    cursor.style.left = evento.clientX + "px";
    cursor.style.top = evento.clientY + "px";
    cursor.style.opacity = "1";
  });

  // Si el mouse sale de la ventana, el punto se esconde
  document.documentElement.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });
}


 // ---------- 4. Carga dinámica de Música en Inicio ----------
async function cargarMusica(destino) {
  try {
    // Buscamos el archivo HTML de Música
    const respuesta = await fetch("musica/index.html");

    if (!respuesta.ok) {
      throw new Error("No se pudo encontrar musica/index.html");
    }

    const html = await respuesta.text();

    const documento = new DOMParser().parseFromString(
      html,
      "text/html"
    );

    // Buscamos solamente el contenido principal
    const principal = documento.querySelector("main.pagina-musica");

    if (!principal) {
      throw new Error("No se encontró .pagina-musica");
    }

    // Copiamos el contenido sin duplicar el main
    const bloque = document.createElement("div");
    bloque.className = principal.className;

    const copia = document.importNode(principal, true);

    // Corregimos las rutas de videos e imágenes
    copia.querySelectorAll("[src]").forEach(elemento => {
      const ruta = elemento.getAttribute("src");

      if (ruta && !ruta.startsWith("http") && !ruta.startsWith("data:")) {
        elemento.setAttribute(
          "src",
          new URL(ruta, respuesta.url).href
        );
      }
    });

    bloque.append(...copia.childNodes);
    destino.appendChild(bloque);

  } catch (error) {
    console.error("Error al cargar Música:", error);

    destino.textContent = "No pudimos cargar la música acá. ";

    const enlace = document.createElement("a");
    enlace.href = "musica/";
    enlace.textContent = "Ir a la página de Música";

    destino.appendChild(enlace);
  }
}

// ---------- 5. Detectar el final de Inicio ----------
function cargarMusicaAlFinalDeLaPortada() {
  const portada = document.querySelector(".hero-inicio");
  const destino = document.getElementById("musica-contenido");

  if (!portada || !destino) return;

  let cargando = false;

  function detectarFinalPortada() {
    const finalPortada = portada.getBoundingClientRect().bottom;

    if (!cargando && window.scrollY > 30 &&
        finalPortada <= window.innerHeight + 80) {

      cargando = true;

      window.removeEventListener("scroll", detectarFinalPortada);

      cargarMusica(destino);
    }
  }

  window.addEventListener("scroll", detectarFinalPortada, {
    passive: true
  });
}

// ---------- Arranque ----------
marcarPaginaActiva();
controlarVideo();
activarCursorPersonalizado();
cargarMusicaAlFinalDeLaPortada();
