/* Instalar la app (PWA ligera, sin service worker).
 *
 * - Android/Chrome: captura beforeinstallprompt y ofrece "Instalar la app".
 * - iPhone/iPad en Safari: abre un aviso con los pasos de Compartir.
 * - iOS en Chrome/Firefox y navegadores internos (WhatsApp, Facebook,
 *   Instagram, WebView de Android): aviso "Ábrelo en Safari/Chrome".
 * - Si ya corre instalada, no hace nada.
 *
 * Los estilos van en una hoja construida por CSSOM (adoptedStyleSheets) y
 * no en un <style>, porque la CSP del sitio usa style-src 'self' y bloquea
 * los <style> en línea. Sin soporte de adoptedStyleSheets (iOS < 16.4) la
 * función se omite: instalar a mano desde el navegador sigue funcionando. */
(function () {
  "use strict";

  var CLAVE_CERRADO = "instalarAppCerrado";
  var DIAS_OCULTO = 30;

  // ---------- ¿Ya corre instalada? ----------
  function yaInstalada() {
    try {
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
    } catch (e) { /* matchMedia no disponible */ }
    return window.navigator.standalone === true;
  }
  if (yaInstalada()) return;

  // ---------- Plataforma ----------
  var ua = window.navigator.userAgent || "";
  var esIOS = /iPad|iPhone|iPod/.test(ua) ||
    (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
  var esAndroid = /Android/i.test(ua);
  var esInterno = /FBAN|FBAV|Instagram|WhatsApp|MicroMessenger|Line\/|; wv\)/.test(ua);
  var esOtroIOS = /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);

  // Modo del aviso: "safari" (pasos), "abrir-safari", "abrir-chrome" o null.
  var modoAviso = null;
  if (esIOS) modoAviso = (esInterno || esOtroIOS) ? "abrir-safari" : "safari";
  else if (esAndroid && esInterno) modoAviso = "abrir-chrome";

  var soportaHoja = "adoptedStyleSheets" in document && typeof CSSStyleSheet === "function" &&
    "replaceSync" in CSSStyleSheet.prototype;
  if (!soportaHoja || typeof HTMLDialogElement === "undefined") return;

  // ---------- Preferencia de "cerrado" ----------
  function fueCerrado() {
    try {
      var t = parseInt(window.localStorage.getItem(CLAVE_CERRADO), 10);
      return !isNaN(t) && Date.now() - t < DIAS_OCULTO * 86400000;
    } catch (e) { return false; }
  }
  function marcarCerrado() {
    try { window.localStorage.setItem(CLAVE_CERRADO, String(Date.now())); } catch (e) { /* sin storage */ }
  }
  if (fueCerrado()) return;

  // ---------- Estilos ----------
  var CSS =
    ".instalar-app__item{min-height:44px;display:flex;align-items:center}" +
    ".instalar-app__item[data-reservado]{visibility:hidden}" +
    ".instalar-app__item[hidden]{display:none}" +
    ".instalar-app__boton{display:inline-flex;align-items:center;gap:.5rem;min-height:44px;" +
    "padding:0;margin:0;background:none;border:0;font:inherit;cursor:pointer;" +
    "color:var(--color-primario-texto-suave);text-align:left}" +
    ".instalar-app__boton:hover{color:var(--color-primario-texto);text-decoration:underline}" +
    ".instalar-app__boton:focus-visible{color:var(--color-primario-texto);" +
    "outline:2px solid var(--color-primario-texto);outline-offset:2px;border-radius:4px}" +
    ".instalar-app__icono{width:1.25em;height:1.25em;flex:none}" +
    ".instalar-app__dialogo{box-sizing:border-box;width:min(28rem,calc(100vw - 2rem));max-height:calc(100vh - 2rem);" +
    "overflow:auto;padding:1.5rem;border:1px solid var(--color-borde);border-radius:12px;" +
    "background:var(--color-superficie);color:var(--color-texto)}" +
    ".instalar-app__dialogo::backdrop{background:color-mix(in srgb,var(--color-fondo) 70%,transparent)}" +
    ".instalar-app__titulo{margin:0 0 .75rem;font-size:1.25rem;line-height:1.3}" +
    ".instalar-app__texto{margin:0 0 .75rem;line-height:1.5}" +
    ".instalar-app__pasos{margin:0 0 1.25rem;padding-left:1.25rem;line-height:1.5}" +
    ".instalar-app__pasos li{margin-bottom:.6rem;padding-left:.25rem}" +
    ".instalar-app__pasos svg{width:1.2em;height:1.2em;vertical-align:-.2em;margin:0 .15em}" +
    ".instalar-app__cerrar{display:inline-flex;align-items:center;justify-content:center;min-height:44px;" +
    "min-width:44px;padding:0 1.25rem;border:0;border-radius:8px;font:inherit;font-weight:700;cursor:pointer;" +
    "background:var(--color-acento);color:var(--color-acento-texto)}" +
    ".instalar-app__cerrar:focus-visible{outline:3px solid var(--color-focus-outline);outline-offset:3px}" +
    "@media (prefers-reduced-motion:no-preference){" +
    ".instalar-app__dialogo[open]{animation:instalar-app-entrada .18s ease-out}" +
    "@keyframes instalar-app-entrada{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}";

  var hoja = new CSSStyleSheet();
  hoja.replaceSync(CSS);
  document.adoptedStyleSheets = document.adoptedStyleSheets.concat([hoja]);

  // ---------- Íconos (SVG, sin emoji) ----------
  var SVG_INSTALAR =
    '<svg class="instalar-app__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';
  var SVG_COMPARTIR =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 15V3"/><path d="m8 7 4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  var SVG_MAS =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>';

  // ---------- Aviso (dialog nativo: Esc, foco atrapado y devuelto) ----------
  var dialogo = null;
  var disparador = null;

  function contenidoAviso() {
    if (modoAviso === "safari") {
      return {
        titulo: "Instalar la app en tu iPhone o iPad",
        html:
          '<p class="instalar-app__texto">Sigue estos pasos en Safari:</p>' +
          '<ol class="instalar-app__pasos">' +
          "<li>Toca el botón <strong>Compartir</strong> " + SVG_COMPARTIR + " (en la barra de Safari).</li>" +
          "<li>Desliza hacia abajo y elige <strong>Añadir a pantalla de inicio</strong> " + SVG_MAS + ".</li>" +
          "<li>Toca <strong>Añadir</strong>. La app aparecerá con el escudo de la escuela.</li>" +
          "</ol>"
      };
    }
    if (modoAviso === "abrir-safari") {
      return {
        titulo: "Ábrelo en Safari",
        html:
          '<p class="instalar-app__texto">Este navegador no puede instalar la app en iPhone o iPad.</p>' +
          '<p class="instalar-app__texto">Copia la dirección de esta página, ábrela en <strong>Safari</strong> ' +
          "y vuelve a tocar <strong>Instalar la app</strong>.</p>"
      };
    }
    return {
      titulo: "Ábrelo en Chrome",
      html:
        '<p class="instalar-app__texto">Este navegador no puede instalar la app.</p>' +
        '<p class="instalar-app__texto">Abre esta página en <strong>Chrome</strong> ' +
        "(menú de tres puntos → <strong>Abrir en el navegador</strong>) y vuelve a tocar " +
        "<strong>Instalar la app</strong>.</p>"
    };
  }

  function cerrarAviso() {
    if (dialogo && dialogo.open) dialogo.close();
  }

  function abrirAviso() {
    if (!dialogo) {
      var c = contenidoAviso();
      dialogo = document.createElement("dialog");
      dialogo.className = "instalar-app__dialogo";
      dialogo.setAttribute("aria-labelledby", "instalar-app-titulo");
      dialogo.innerHTML =
        '<h2 id="instalar-app-titulo" class="instalar-app__titulo">' + c.titulo + "</h2>" +
        c.html +
        '<button type="button" class="instalar-app__cerrar">Entendido</button>';
      dialogo.querySelector(".instalar-app__cerrar").addEventListener("click", cerrarAviso);
      // Clic en el fondo oscuro (fuera del cuadro) también cierra.
      dialogo.addEventListener("click", function (ev) {
        if (ev.target === dialogo) cerrarAviso();
      });
      dialogo.addEventListener("close", function () {
        marcarCerrado();
        ocultarEntrada();
        if (disparador && document.contains(disparador)) { try { disparador.focus(); } catch (e) { /* ignorar */ } }
      });
      document.body.appendChild(dialogo);
    }
    dialogo.showModal();
  }

  // ---------- Entrada en el pie ----------
  var entrada = null;

  function ocultarEntrada() {
    if (entrada) entrada.hidden = true;
  }

  function crearEntrada(reservar) {
    if (entrada) return entrada;
    var pie = document.querySelector(".pie");
    if (!pie) return null;

    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "instalar-app__boton";
    boton.innerHTML = SVG_INSTALAR + "<span>Instalar la app</span>";
    boton.addEventListener("click", function () {
      disparador = boton;
      alTocar();
    });

    // Contenedor preferido: lista de la columna "Ayuda y familia".
    var lista = null;
    var titulos = pie.querySelectorAll(".pie__columna-titulo");
    for (var i = 0; i < titulos.length; i++) {
      if (titulos[i].textContent.trim() === "Ayuda y familia") {
        var sig = titulos[i].nextElementSibling;
        if (sig && sig.classList.contains("pie__enlaces")) lista = sig;
        break;
      }
    }

    if (lista) {
      entrada = document.createElement("li");
    } else {
      entrada = document.createElement("div");
    }
    entrada.className = "instalar-app__item";
    entrada.appendChild(boton);
    // Reserva el espacio (44 px) invisible hasta saber si se puede instalar.
    if (reservar) entrada.setAttribute("data-reservado", "");
    (lista || pie).appendChild(entrada);
    return entrada;
  }

  function mostrarEntrada() {
    if (!entrada && !crearEntrada(false)) return;
    entrada.removeAttribute("data-reservado");
    entrada.hidden = false;
  }

  // ---------- Android/Chrome: aviso nativo diferido ----------
  var promptDiferido = null;

  function alTocar() {
    if (promptDiferido) {
      var p = promptDiferido;
      promptDiferido = null;
      p.prompt();
      p.userChoice.then(function (r) {
        if (r && r.outcome === "dismissed") marcarCerrado();
        ocultarEntrada();
      }, ocultarEntrada);
      return;
    }
    abrirAviso();
  }

  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    promptDiferido = ev;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mostrarEntrada);
    } else {
      mostrarEntrada();
    }
  });

  window.addEventListener("appinstalled", function () {
    promptDiferido = null;
    ocultarEntrada();
  });

  // ---------- iOS y navegadores internos: sin evento, se muestra directo ----------
  function iniciar() {
    if (modoAviso) {
      mostrarEntrada();
    } else if (esAndroid) {
      // Android/Chrome: reserva el espacio; si el evento no llega, se libera.
      crearEntrada(true);
      window.setTimeout(function () {
        if (!promptDiferido && entrada && entrada.hasAttribute("data-reservado")) entrada.hidden = true;
      }, 4000);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
