// ---------- Formulario----------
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

  // ---------- Fecha de hoy (formato AAAA-MM-DD, como el input date) ----------
  function hoy() {
    const d = new Date();
    const mes = String(d.getMonth() + 1).padStart(2, "0");
    const dia = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mes}-${dia}`;
  }

  // El calendario no deja elegir días anteriores a hoy
  fecha.min = hoy();

  // ---------- Reglas de validación ----------
  // Cada regla recibe el valor y devuelve un texto de error, o "" si está bien.
  // El nombre de cada regla coincide con el id del campo.
  const reglas = {
    nombre(valor) {
      if (valor === "") return "Escribí tu nombre.";
      if (valor.length < 2) return "El nombre tiene que tener al menos 2 caracteres.";
      if (valor.length > 60) return "El nombre no puede superar los 60 caracteres.";
      if (!/^[\p{L}\s'.-]+$/u.test(valor)) return "El nombre solo puede tener letras y espacios.";
      return "";
    },

    email(valor) {
      if (valor === "") return "Escribí tu email.";
      // algo + @ + algo + punto + al menos 2 letras, sin espacios
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
        return "El email no es válido. Tiene que ser algo como nombre@dominio.com.";
      }
      return "";
    },

    motivo(valor) {
      if (valor === "") return "Elegí el motivo de tu mensaje.";
      return "";
    },

    fecha(valor) {
      if (valor === "") return "Indicá la fecha del evento.";
      // Al estar en formato AAAA-MM-DD, se pueden comparar como texto
      if (valor < hoy()) return "La fecha no puede ser anterior a hoy.";
      return "";
    },

    mensaje(valor) {
      if (valor === "") return "Escribí tu mensaje.";
      if (valor.length < 20) return `El mensaje es muy corto: faltan ${20 - valor.length} caracteres para llegar al mínimo de 20.`;
      if (valor.length > MAX_MENSAJE) return `El mensaje supera los ${MAX_MENSAJE} caracteres: sobran ${valor.length - MAX_MENSAJE}.`;
      return "";
    }
  };

  // ---------- Mostrar u ocultar el error de un campo ----------
  function mostrarError(campo, texto) {
    const zonaError = document.getElementById("error-" + campo.id);
    const hayError = texto !== "";

    zonaError.textContent = texto;
    campo.classList.toggle("is-invalid", hayError);
    campo.classList.toggle("is-valid", !hayError);
    campo.setAttribute("aria-invalid", hayError ? "true" : "false");
  }

  function limpiarCampo(campo) {
    document.getElementById("error-" + campo.id).textContent = "";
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
    // Al salir del campo, se valida
    campo.addEventListener("blur", () => {
      if (!campo.disabled) validarCampo(campo);
    });
    // Si ya tenía un error, se revalida en cada tecla para que desaparezca apenas se corrige
    campo.addEventListener("input", () => {
      if (campo.classList.contains("is-invalid")) validarCampo(campo);
    });
  });

  // ---------- El campo "Fecha" solo aparece con Booking ----------
  motivo.addEventListener("change", () => {
    const esBooking = motivo.value === "Booking";
    grupoFecha.hidden = !esBooking;
    fecha.disabled = !esBooking;   // un campo deshabilitado no se valida ni se envía
    if (!esBooking) {
      fecha.value = "";
      limpiarCampo(fecha);
    }
    validarCampo(motivo);
  });

  // ---------- Contador de caracteres ----------
  mensaje.addEventListener("input", () => {
    const cantidad = mensaje.value.length;
    contador.textContent = `${cantidad} / ${MAX_MENSAJE}`;
    contador.classList.toggle("contador-excedido", cantidad > MAX_MENSAJE);
  });

  // ---------- Mensaje de estado (éxito o error de envío) ----------
  function mostrarEstado(texto, tipo) {
    estado.textContent = texto;
    estado.className = "estado-envio " + (tipo === "ok" ? "estado-ok" : "estado-error");
  }

  // ---------- Volver el formulario a cero ----------
  function reiniciarFormulario() {
    formulario.reset();
    campos.forEach(limpiarCampo);
    grupoFecha.hidden = true;
    fecha.disabled = true;
    contador.textContent = `0 / ${MAX_MENSAJE}`;
    contador.classList.remove("contador-excedido");
  }

  // ---------- Envío ----------
  async function enviar() {
    const textoBoton = boton.textContent;
    boton.disabled = true;
    boton.textContent = "Enviando...";

    try {
      // Modo de prueba: todavía no hay clave de Web3Forms
      if (WEB3FORMS_KEY === "") {
        await new Promise(resolver => setTimeout(resolver, 600));
        mostrarEstado("Modo de prueba: los datos son válidos, pero todavía no se envían.", "ok");
        reiniciarFormulario();
        return;
      }

      // Envío real: se juntan los campos y se suma la clave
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
        mostrarEstado("¡Gracias! Recibimos tu mensaje y te vamos a responder pronto.", "ok");
        reiniciarFormulario();
      } else {
        throw new Error(resultado.message || "Respuesta sin éxito");
      }

    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      mostrarEstado(`No pudimos enviar el mensaje. Probá de nuevo o escribinos a ${MAIL_CONTACTO}.`, "error");

    } finally {
      boton.disabled = false;
      boton.textContent = textoBoton;
    }
  }

  // ----------  Al apretar "Enviar" ----------
  formulario.addEventListener("submit", async evento => {
    evento.preventDefault();   // evita que el navegador envíe y recargue la página

    estado.textContent = "";
    estado.className = "estado-envio";

    let primerError = null;
    campos.forEach(campo => {
      if (campo.disabled) return;            // salta la fecha si no es Booking
      const esValido = validarCampo(campo);
      if (!esValido && !primerError) primerError = campo;
    });

    if (primerError) {
      primerError.focus();                   // lleva el cursor al primer error
      mostrarEstado("Revisá los campos marcados antes de enviar.", "error");
      return;
    }

    await enviar();
  });
}