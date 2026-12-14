
// =========================================================
// galeria.js: efectos de la página Galería
// =========================================================

function inicializarGaleria(contenedor = document) {

  const galeria = contenedor.querySelector(".collage-galeria");

  if (!galeria) return;

  // Evitar inicializar dos veces la misma galería

  if (galeria.dataset.inicializada === "true") return;

  galeria.dataset.inicializada = "true";

  const fotos = galeria.querySelectorAll(".foto-galeria");

  if (fotos.length === 0) return;


  // ---------- 1. Efecto al tocar una foto ----------

  fotos.forEach(foto => {

    foto.addEventListener("click", () => {
      foto.classList.toggle("activa");
    });

  });


  // ---------- 2. Glitch aleatorio ----------

  setInterval(() => {

    const numeroAleatorio = Math.floor(Math.random() * fotos.length);

    const fotoAleatoria = fotos[numeroAleatorio];

    if (!fotoAleatoria) return;

    fotoAleatoria.classList.add("glitch-random");

    setTimeout(() => {
      fotoAleatoria.classList.remove("glitch-random");
    }, 250);

  }, 1800);


  // ---------- 3. Flechas para pasar las fotos ----------

  const contenedorGaleria = galeria.closest(".pagina-galeria") || contenedor;

  const anterior = contenedorGaleria.querySelector(
    ".flecha-galeria.anterior"
  );

  const siguiente = contenedorGaleria.querySelector(
    ".flecha-galeria.siguiente"
  );

  function pasarFoto(direccion) {

    const estilos = getComputedStyle(galeria);

    const espacio = parseFloat(estilos.gap) || 0;

    const anchoFoto = fotos[0].getBoundingClientRect().width;

    galeria.scrollBy({
      left: direccion * (anchoFoto + espacio),
      behavior: "smooth"
    });

  }

  if (anterior) {

    anterior.addEventListener("click", () => {
      pasarFoto(-1);
    });

  }

  if (siguiente) {

    siguiente.addEventListener("click", () => {
      pasarFoto(1);
    });

  }

}


// ---------- 4. Inicializar al abrir la página ----------

if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", () => {
    inicializarGaleria(document);
  });

} else {

  inicializarGaleria(document);

}


// Permitir que main.js inicialice la galería cargada en Inicio

window.inicializarGaleria = inicializarGaleria;
