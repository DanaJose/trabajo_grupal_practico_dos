// =========================================================
// main.js: funciones comunes a todas las páginas
// =========================================================

// ---------- 1. Marcar la página activa en el menú ----------
const pagina = location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navbar a[href]").forEach(enlace => {
  if (enlace.getAttribute("href").split("#")[0] === pagina) {
    enlace.classList.add("active");
    const menu = enlace.closest(".dropdown");
    if (menu) menu.querySelector(".dropdown-toggle").classList.add("active");
  }
});

// ---------- 2. Video de fondo de la portada ----------
const video = document.querySelector(".hero-video");
const botonVideo = document.getElementById("btnVideo");

if (video && botonVideo) {
  // Si la persona pidió menos movimiento en su sistema, arranca pausado
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.pause();
    botonVideo.textContent = "Reproducir video";
  }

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

if (window.matchMedia("(hover: hover)").matches) {

  const cursor = document.createElement("div");

  cursor.classList.add("cursor-punto");

  document.body.appendChild(cursor);

  document.addEventListener("mousemove", (evento) => {

    cursor.style.left = evento.clientX + "px";
    cursor.style.top = evento.clientY + "px";

  });

}


// ======================================
// CARGA DINÁMICA DE MUSICA.HTML
// ======================================

const destinoMusica = document.getElementById("musica-contenido");

let musicaCargada = false;

// ======================================
// FUNCIÓN PARA CARGAR MÚSICA
// ======================================

async function cargarMusica() {

  if (musicaCargada || !destinoMusica) return;

  musicaCargada = true;

  try {

    const rutaMusica = window.location.hostname === "danajose.github.io"
      ? "musica/"
      : "musica.html";

    const respuesta = await fetch(rutaMusica);

    if (!respuesta.ok) {
      throw new Error("No se pudo encontrar Música");
    }

    const html = await respuesta.text();

    const documento = new DOMParser().parseFromString(
      html,
      "text/html"
    );

    const contenidoMusica = documento.querySelector("main");

    if (!contenidoMusica) {
      throw new Error("No se encontró el elemento main");
    }

    destinoMusica.appendChild(
      document.importNode(contenidoMusica, true)
    );

    console.log("¡Música cargada correctamente!");

  } catch (error) {

    console.error("Error al cargar Música:", error);

    destinoMusica.textContent = "Error: " + error.message;

    musicaCargada = false;
  }
}

// ======================================
// DETECTAR EL FINAL DE LA PORTADA
// ======================================

const portada = document.querySelector(".hero-inicio");

let cargaActivada = false;

function detectarFinalPortada() {

  if (!portada || !destinoMusica || cargaActivada) return;

  const finalPortada = portada.getBoundingClientRect().bottom;

  if (
    window.scrollY > 30 &&
    finalPortada <= window.innerHeight + 80
  ) {

    cargaActivada = true;

    console.log("¡Llegaste al final de la portada!");

    cargarMusica();

    window.removeEventListener("scroll", detectarFinalPortada);
  }
}

if (portada && destinoMusica) {
  window.addEventListener("scroll", detectarFinalPortada);
}
