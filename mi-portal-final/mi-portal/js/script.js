/**
 * COLOMBIA MÁGICA - Portal Turístico
 * script.js — Funcionalidades JavaScript del portal
 */

/* =============================================
   VALIDACIÓN DEL FORMULARIO DE CONTACTO
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  const formulario = document.getElementById('formularioContacto');
  if (!formulario) return;

  // Referencias a campos
  const campoNombre  = document.getElementById('nombre');
  const campoEmail   = document.getElementById('email');
  const campoDestino = document.getElementById('destino');    // select
  const campoMensaje = document.getElementById('mensaje');
  const campoTerms   = document.getElementById('terminos');   // checkbox
  const alertaExito  = document.getElementById('alertaExito');

  // Función auxiliar: mostrar error en un campo
  function mostrarError(campo, mensajeEl, texto) {
    campo.classList.add('error');
    campo.classList.remove('exito');
    mensajeEl.textContent = texto;
    mensajeEl.classList.add('visible');
  }

  // Función auxiliar: marcar campo como válido
  function marcarExito(campo, mensajeEl) {
    campo.classList.remove('error');
    campo.classList.add('exito');
    mensajeEl.classList.remove('visible');
  }

  // Validación individual para feedback en tiempo real
  if (campoNombre) {
    campoNombre.addEventListener('input', function () {
      const err = document.getElementById('errorNombre');
      if (this.value.trim().length < 3) {
        mostrarError(this, err, 'El nombre debe tener al menos 3 caracteres.');
      } else {
        marcarExito(this, err);
      }
    });
  }

  if (campoEmail) {
    campoEmail.addEventListener('input', function () {
      const err = document.getElementById('errorEmail');
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regex.test(this.value.trim())) {
        mostrarError(this, err, 'Ingresa un correo electrónico válido (ej: usuario@correo.com).');
      } else {
        marcarExito(this, err);
      }
    });
  }

  if (campoMensaje) {
    campoMensaje.addEventListener('input', function () {
      const err = document.getElementById('errorMensaje');
      if (this.value.trim().length < 20) {
        mostrarError(this, err, 'El mensaje debe tener al menos 20 caracteres.');
      } else {
        marcarExito(this, err);
      }
    });
  }

  // Envío del formulario — validación completa
  formulario.addEventListener('submit', function (e) {
    e.preventDefault();
    let valido = true;

    // Validar nombre
    const errNombre = document.getElementById('errorNombre');
    if (!campoNombre || campoNombre.value.trim().length < 3) {
      mostrarError(campoNombre, errNombre, 'El nombre debe tener al menos 3 caracteres.');
      valido = false;
    } else {
      marcarExito(campoNombre, errNombre);
    }

    // Validar email
    const errEmail = document.getElementById('errorEmail');
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!campoEmail || !regexEmail.test(campoEmail.value.trim())) {
      mostrarError(campoEmail, errEmail, 'Ingresa un correo electrónico válido.');
      valido = false;
    } else {
      marcarExito(campoEmail, errEmail);
    }

    // Validar select (destino)
    const errDestino = document.getElementById('errorDestino');
    if (!campoDestino || campoDestino.value === '') {
      mostrarError(campoDestino, errDestino, 'Por favor selecciona un destino de interés.');
      valido = false;
    } else {
      marcarExito(campoDestino, errDestino);
    }

    // Validar mensaje
    const errMensaje = document.getElementById('errorMensaje');
    if (!campoMensaje || campoMensaje.value.trim().length < 20) {
      mostrarError(campoMensaje, errMensaje, 'El mensaje debe tener al menos 20 caracteres.');
      valido = false;
    } else {
      marcarExito(campoMensaje, errMensaje);
    }

    // Validar checkbox de términos
    const errTerms = document.getElementById('errorTerminos');
    if (!campoTerms || !campoTerms.checked) {
      errTerms.textContent = 'Debes aceptar los términos y condiciones para continuar.';
      errTerms.classList.add('visible');
      valido = false;
    } else {
      errTerms.classList.remove('visible');
    }

    // Si todo es válido, mostrar mensaje de éxito
    if (valido) {
      alertaExito.classList.add('visible');
      formulario.reset();
      // Limpiar clases de validación
      [campoNombre, campoEmail, campoDestino, campoMensaje].forEach(function(c) {
        if (c) { c.classList.remove('exito', 'error'); }
      });
      // Scroll suave hacia el mensaje de éxito
      alertaExito.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Ocultar el mensaje después de 6 segundos
      setTimeout(function () {
        alertaExito.classList.remove('visible');
      }, 6000);
    }
  });

  /* =============================================
     NAVBAR ACTIVO SEGÚN PÁGINA ACTUAL
     ============================================= */
  const rutaActual = window.location.pathname.split('/').pop();
  const enlaces = document.querySelectorAll('.nav-link-personalizado');
  enlaces.forEach(function (enlace) {
    const href = enlace.getAttribute('href');
    if (href === rutaActual || (rutaActual === '' && href === 'index.html')) {
      enlace.classList.add('active');
    }
  });

});
