
// =========================================================
// galeria.js: efectos de la página Galería
// =========================================================

const galeria = document.querySelector(".collage-galeria");
const fotos = document.querySelectorAll(".foto-galeria");

// Comprobamos que estemos en la página de galería
if (galeria && fotos.length > 0) {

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

    fotoAleatoria.classList.add("glitch-random");

    setTimeout(() => {

      fotoAleatoria.classList.remove("glitch-random");

    }, 250);

  }, 1800);

}
