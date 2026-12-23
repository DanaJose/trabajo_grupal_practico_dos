
// ---------- Formulario ----------
const formulario = document.getElementById("formContacto");

if (formulario) {
  const campos = ["nombre", "email", "motivo", "fecha", "mensaje"]
    .map(id => document.getElementById(id));

  const motivo = document.getElementById("motivo");
  const fecha = document.getElementById("fecha");
  const grupoFecha = document.getElementById("grupoFecha");
  const mensaje = document.getElementById("mensaje");
  const contador = document.getElementById("contador");
  const boton = document.getElementById("botonEnviar");
  const estado = document.getElementById("estadoEnvio");

  const MAX_MENSAJE = 500;

  // ---------- Traducciones ----------
  const mensajes = {
    es: {
      nombreVacio: "Escribí tu nombre.",
      nombreCorto: "El nombre tiene que tener al menos 2 caracteres.",
      nombreLargo: "El nombre no puede superar los 60 caracteres.",
      nombreInvalido: "El nombre solo puede tener letras y espacios.",

      emailVacio: "Escribí tu email.",
      emailInvalido: "El email no es válido. Tiene que ser algo como nombre@dominio.com.",

      motivoVacio: "Elegí el motivo de tu mensaje.",

      fechaVacia: "Indicá la fecha del evento.",
      fechaAnterior: "La fecha no puede ser anterior a hoy.",

      mensajeVacio: "Escribí tu mensaje.",
      mensajeCorto: faltan => `El mensaje es muy corto: faltan ${faltan} caracteres para llegar al mínimo de 20.`,
      mensajeLargo: sobran => `El mensaje supera los ${MAX_MENSAJE} caracteres: sobran ${sobran}.`,

      enviando: "Enviando...",
      prueba: "Modo de prueba: los datos son válidos, pero todavía no se envían.",
      exito: "¡Gracias! Recibimos tu mensaje y te vamos a responder pronto.",
      errorEnvio: mail => `No pudimos enviar el mensaje. Probá de nuevo o escribinos a ${mail}.`,
      revisar: "Revisá los campos marcados antes de enviar."
    },

    en: {
      nombreVacio: "Please enter your name.",
      nombreCorto: "Your name must contain at least 2 characters.",
      nombreLargo: "Your name cannot exceed 60 characters.",
      nombreInvalido: "Your name can only contain letters and spaces.",

      emailVacio: "Please enter your email address.",
      emailInvalido: "The email address is invalid. It must look like name@domain.com.",

      motivoVacio: "Please choose the reason for your message.",

      fechaVacia: "Please enter the event date.",
      fechaAnterior: "The date cannot be earlier than today.",

      mensajeVacio: "Please enter your message.",
      mensajeCorto: faltan => `Your message is too short: ${faltan} more characters are needed to reach the 20-character minimum.`,
      mensajeLargo: sobran => `Your message exceeds the ${MAX_MENSAJE}-character limit by ${sobran} characters.`,

      enviando: "Sending...",
      prueba: "Test mode: your information is valid, but it has not been sent yet.",
      exito: "Thank you! We received your message and will get back to you soon.",
      errorEnvio: mail => `We couldn't send your message. Please try again or email us at ${mail}.`,
      revisar: "Please review the highlighted fields before submitting."
    }
  };

  function idiomaActual() {
    return window.idiomaActual === "en" ||
      document.documentElement.lang === "en"
      ? "en"
      : "es";
  }

  function traducir(clave, ...parametros) {
    const idioma = idiomaActual();
    const texto = mensajes[idioma][clave];

    return typeof texto === "function"
      ? texto(...parametros)
      : texto;
  }

  // ---------- Fecha de hoy (formato AAAA-MM-DD) ----------
  function hoy() {
    const d = new Date();
    const mes = String(d.getMonth() + 1).padStart(2, "0");
    const dia = String(d.getDate()).padStart(2, "0");

    return `${d.getFullYear()}-${mes}-${dia}`;
  }

  // El calendario no deja elegir días anteriores a hoy
  fecha.min = hoy();

  // ---------- Reglas de validación ----------
  const reglas = {
    nombre(valor) {
      if (valor === "") return traducir("nombreVacio");
      if (valor.length < 2) return traducir("nombreCorto");
      if (valor.length > 60) return traducir("nombreLargo");
      if (!/^[\p{L}\s'.-]+$/u.test(valor)) {
        return traducir("nombreInvalido");
      }

      return "";
    },

    email(valor) {
      if (valor === "") return traducir("emailVacio");

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
        return traducir("emailInvalido");
      }

      return "";
    },

    motivo(valor) {
      if (valor === "") return traducir("motivoVacio");
      return "";
    },

    fecha(valor) {
      if (valor === "") return traducir("fechaVacia");
      if (valor < hoy()) return traducir("fechaAnterior");

      return "";
    },

    mensaje(valor) {
      if (valor === "") return traducir("mensajeVacio");

      if (valor.length < 20) {
        return traducir("mensajeCorto", 20 - valor.length);
      }

      if (valor.length > MAX_MENSAJE) {
        return traducir("mensajeLargo", valor.length - MAX_MENSAJE);
      }

      return "";
    }
  };

  // ---------- Mostrar u ocultar el error de un campo ----------
  function mostrarError(campo, texto) {
    const zonaError = document.getElementById("error-" + campo.id);
    const hayError = texto !== "";

    if (zonaError) {
      zonaError.textContent = texto;
    }

    campo.classList.toggle("is-invalid", hayError);
    campo.classList.toggle("is-valid", !hayError);
    campo.setAttribute("aria-invalid", hayError ? "true" : "false");
  }

  function limpiarCampo(campo) {
    const zonaError = document.getElementById("error-" + campo.id);

    if (zonaError) {
      zonaError.textContent = "";
    }

    campo.classList.remove("is-invalid", "is-valid");
    campo.setAttribute("aria-invalid", "false");
  }

  // Valida un campo y devuelve true si está bien
  function validarCampo(campo) {
    const valor = campo.value.trim();
    const texto = reglas[campo.id](valor);

    mostrarError(campo, texto);

    return texto === "";
  }

  // ---------- Validación mientras la persona escribe ----------
  campos.forEach(campo => {
    campo.addEventListener("blur", () => {
      if (!campo.disabled) {
        validarCampo(campo);
      }
    });

    campo.addEventListener("input", () => {
      if (campo.classList.contains("is-invalid")) {
        validarCampo(campo);
      }
    });
  });

  // ---------- El campo "Fecha" solo aparece con Booking ----------
  motivo.addEventListener("change", () => {
    const esBooking = motivo.value === "Booking";

    grupoFecha.hidden = !esBooking;
    fecha.disabled = !esBooking;

    if (!esBooking) {
      fecha.value = "";
      limpiarCampo(fecha);
    }

    validarCampo(motivo);
  });

  // ---------- Contador de caracteres ----------
  function actualizarContador() {
    const cantidad = mensaje.value.length;

    contador.textContent = `${cantidad} / ${MAX_MENSAJE}`;
    contador.classList.toggle(
      "contador-excedido",
      cantidad > MAX_MENSAJE
    );
  }

  mensaje.addEventListener("input", actualizarContador);

  // ---------- Mensaje de estado ----------
  let estadoActual = null;

  function mostrarEstado(clave, tipo, ...parametros) {
    estadoActual = { clave, tipo, parametros };

    estado.textContent = traducir(clave, ...parametros);
    estado.className = "estado-envio " +
      (tipo === "ok" ? "estado-ok" : "estado-error");
  }

  function limpiarEstado() {
    estadoActual = null;
    estado.textContent = "";
    estado.className = "estado-envio";
  }

  // ---------- Volver el formulario a cero ----------
  function reiniciarFormulario() {
    formulario.reset();

    campos.forEach(limpiarCampo);

    grupoFecha.hidden = true;
    fecha.disabled = true;

    actualizarContador();
  }

  // ---------- Envío ----------
  async function enviar() {
    const textoBoton = boton.textContent;

    boton.disabled = true;
    boton.textContent = traducir("enviando");

    try {
      // Modo de prueba: todavía no hay clave de Web3Forms
      if (WEB3FORMS_KEY === "") {
        await new Promise(resolver => setTimeout(resolver, 600));

        mostrarEstado("prueba", "ok");
        reiniciarFormulario();

        return;
      }

      // Envío real
      const datos = new FormData(formulario);

      datos.append("access_key", WEB3FORMS_KEY);
      datos.append("subject", "Nuevo mensaje desde el sitio de KatDog");
      datos.append("from_name", "Sitio web KatDog");

      const respuesta = await fetch(URL_ENVIO, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: datos
      });

      const resultado = await respuesta.json();

      if (resultado.success) {
        mostrarEstado("exito", "ok");
        reiniciarFormulario();
      } else {
        throw new Error(resultado.message || "Respuesta sin éxito");
      }

    } catch (error) {
      console.error("Error al enviar el formulario:", error);

      mostrarEstado("errorEnvio", "error", MAIL_CONTACTO);

    } finally {
      boton.disabled = false;
      boton.textContent = textoBoton;
    }
  }

  // ---------- Al apretar "Enviar" ----------
  formulario.addEventListener("submit", async evento => {
    evento.preventDefault();

    limpiarEstado();

    let primerError = null;

    campos.forEach(campo => {
      if (campo.disabled) return;

      const esValido = validarCampo(campo);

      if (!esValido && !primerError) {
        primerError = campo;
      }
    });

    if (primerError) {
      primerError.focus();
      mostrarEstado("revisar", "error");
      return;
    }

    await enviar();
  });

  // ---------- Actualizar los mensajes si cambia el idioma ----------
  const observadorIdioma = new MutationObserver(() => {
    campos.forEach(campo => {
      if (campo.classList.contains("is-invalid")) {
        validarCampo(campo);
      }
    });

    if (estadoActual) {
      estado.textContent = traducir(
        estadoActual.clave,
        ...estadoActual.parametros
      );
    }

    actualizarContador();
  });

  observadorIdioma.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  // Estado inicial del contador
  actualizarContador();
}
