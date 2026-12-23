
const traducciones = {
  es: {
    inicio: "Inicio",
    katdog: "KatDog",
    contacto: "Contacto",
    sobre: "Sobre KatDog",
    trayectoria: "Trayectoria",
    musica: "Música",
    envivo: "En vivo",
    galeria: "Galería"
  },

  en: {
    inicio: "Home",
    katdog: "KatDog",
    contacto: "Contact",
    sobre: "About KatDog",
    trayectoria: "History",
    musica: "Music",
    envivo: "Live",
    galeria: "Gallery"
  }
};

function cambiarIdioma(idioma) {
  document.documentElement.lang = idioma;

  document.querySelectorAll("[data-i18n]").forEach(elemento => {
    const clave = elemento.dataset.i18n;

    if (traducciones[idioma][clave]) {
      elemento.textContent = traducciones[idioma][clave];
    }
  });

  localStorage.setItem("idiomaKatDog", idioma);
}

document.querySelectorAll("[data-language]").forEach(boton => {
  boton.addEventListener("click", () => {
    cambiarIdioma(boton.dataset.language);
  });
});

cambiarIdioma(localStorage.getItem("idiomaKatDog") || "es");

