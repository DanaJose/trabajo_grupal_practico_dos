// =========================================================
// galeria.js: efectos de la página Galería
// =========================================================

const galeria = document.querySelector(".collage-galeria");
const fotos = document.querySelectorAll(".foto-galeria");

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
  // ---------- 3. Flechas para pasar las fotos ----------

  const anterior = document.querySelector(".flecha-galeria.anterior");
  const siguiente = document.querySelector(".flecha-galeria.siguiente");

  function pasarFoto(direccion) {

    const espacio = parseFloat(getComputedStyle(galeria).gap);

    const anchoFoto = fotos[0].getBoundingClientRect().width;

    galeria.scrollBy({
      left: direccion * (anchoFoto + espacio),
      behavior: "smooth"
    });

  }

  anterior.addEventListener("click", () => {
    pasarFoto(-1);
  });

  siguiente.addEventListener("click", () => {
    pasarFoto(1);
  });