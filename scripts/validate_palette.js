#!/usr/bin/env node
/**
 * Valida contraste WCAG AA de la paleta institucional en los 20 temas
 * de Tecno10mixta. Standalone, sin dependencias — solo Node nativo (fs).
 *
 * Uso: node scripts/validate_palette.js
 * Exit code: 1 si hay al menos un fallo, 0 si todo pasa.
 */

const fs = require("fs");
const path = require("path");

const RUTA_CSS = path.join(__dirname, "..", "css", "style.css");

// ---------------------------------------------------------------------
// Config: pares texto/fondo a validar. Extiende esta lista si aparece
// un nuevo par reutilizado en múltiples selectores de style.css.
// tamano: 'normal' -> umbral 4.5:1 | 'grande' -> umbral 3:1
//   ('grande' = texto >=18px, o >=14px bold, por criterio WCAG 1.4.3)
// ---------------------------------------------------------------------
const PARES_CONTRASTE = [
  {
    fg: "--ilu-sobre-acento",
    bg: "--ilu-acento",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-sobre-alerta",
    bg: "--ilu-alerta",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-error",
    bg: "--ilu-fondo",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-error",
    bg: "--ilu-fondo2",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-fondo",
    bg: "--ilu-error",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-sobre-primario",
    bg: "--ilu-error",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-ok",
    bg: "--ilu-fondo",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-ok",
    bg: "--ilu-fondo2",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-fondo",
    bg: "--ilu-ok",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-alerta-texto",
    bg: "--ilu-fondo",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-alerta-texto",
    bg: "--ilu-fondo2",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-texto",
    bg: "--ilu-fondo",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-texto",
    bg: "--ilu-fondo2",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-suave",
    bg: "--ilu-fondo",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-suave",
    bg: "--ilu-fondo2",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-primario",
    bg: "--ilu-fondo",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-primario",
    bg: "--ilu-fondo2",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--ilu-sobre-primario",
    bg: "--ilu-primario",
    tamano: "normal",
    nota: "Texto de las figuras SVG del tema escrito (tema.html)",
  },
  {
    fg: "--color-texto-suave",
    bg: "--color-superficie",
    tamano: "normal",
    nota: "Etiqueta 'S5 · Tema N' (.badge-tema, 12px bold) sobre las tarjetas del Temario (.tarjeta-temario) y de Trabajos (.tarjeta)",
  },
  {
    fg: "--color-texto",
    bg: "--secuencia-fondo",
    tamano: "normal",
    nota: "Franja de la secuencia activa (.secuencia-activa): título, línea '3 temas · estás aquí', ícono y estado (Terminada/Actual/Próxima) sobre el tinte del tema",
  },
  {
    fg: "--color-borde-activo",
    bg: "--secuencia-fondo",
    tamano: "grande",
    nota: "Franja de la secuencia activa: borde izquierdo de 6px (no texto, 3:1) contra el tinte del tema",
  },
  {
    fg: "--color-texto",
    bg: "--color-fondo",
    tamano: "normal",
    nota: "Pestañas de secuencia (.tablist-secuencias__tab--secuencia) no elegidas: 'Secuencia N', nombre y estado sobre el fondo; la elegida usa --secuencia-fondo (par de arriba)",
  },
  {
    fg: "--color-primario-texto",
    bg: "--color-primario",
    tamano: "grande",
    nota: "Encabezado de página (.encabezado-pagina__titulo, h1 de 24/32px bold) sobre la franja primaria",
  },
  {
    fg: "--color-primario-texto-suave",
    bg: "--color-primario",
    tamano: "normal",
    nota: "Encabezado de página: línea de contexto (11px) y descripción sobre la franja primaria",
  },
  {
    fg: "--color-primario-texto",
    bg: "--color-primario",
    tamano: "normal",
    nota: "Texto sobre superficie primaria (botones, header, tarjetas de temario)",
  },
  {
    fg: "--color-primario-texto",
    bg: "--color-primario-suave",
    tamano: "normal",
    nota: "Texto sobre variante suave del primario",
  },
  {
    fg: "--color-primario-texto-suave",
    bg: "--color-primario-suave",
    tamano: "normal",
    nota: "Hero de inicio (#inicio .hero p): texto suave sobre el centro del degradado primario → primario-suave → primario (el peor punto del fondo)",
  },
  {
    fg: "--color-primario-texto-suave",
    bg: "--color-primario",
    tamano: "normal",
    nota: "Texto secundario sobre primario (footer: .pie__marca, .pie__enlaces, .pie__inferior)",
  },
  {
    fg: "--color-texto",
    bg: "--color-fondo",
    tamano: "normal",
    nota: "Texto de cuerpo sobre fondo de página (body); también la entrada actual de .indice-scroll",
  },
  {
    fg: "--color-texto",
    bg: "--color-superficie",
    tamano: "normal",
    nota: "Texto de cuerpo sobre tarjetas/superficies",
  },
  {
    fg: "--color-texto-suave",
    bg: "--color-fondo",
    tamano: "normal",
    nota: "Texto secundario sobre fondo de página; también las entradas en espera/pasadas de .indice-scroll",
  },
  {
    fg: "--color-texto-suave",
    bg: "--color-superficie",
    tamano: "normal",
    nota: "Texto secundario sobre tarjetas/superficies",
  },
  {
    fg: "--color-acento-texto",
    bg: "--color-turquesa",
    tamano: "normal",
    nota: "Texto sobre badges/botones de acento turquesa (.boton-tema, badges, avatar)",
  },
  {
    fg: "--color-primario-texto",
    bg: "--pie-aviso-fondo",
    tamano: "normal",
    nota: "Link del banner de privacidad sobre el fondo mezclado del footer (.pie__aviso)",
  },
  {
    fg: "--color-primario-texto-suave",
    bg: "--pie-aviso-fondo",
    tamano: "normal",
    nota: "Texto de cuerpo del banner de privacidad sobre el fondo mezclado del footer (.pie__aviso)",
  },
  {
    fg: "--color-error-formulario",
    bg: "--color-superficie",
    tamano: "normal",
    nota: "Mensaje de error de formulario (.campo-formulario__error/.cuenta-error) sobre .cuenta-tarjeta/.formulario-contacto",
  },
  {
    // No texto (WCAG 1.4.11, 3:1): borde del badge "vencido" contra la
    // superficie. "grande" solo reutiliza el umbral de 3:1.
    fg: "--color-borde-vencido",
    bg: "--color-superficie",
    tamano: "grande",
    nota: "Borde/punto de estado vencido (.badge-estado[data-estado=atrasada], semaforo) - no texto, 3:1",
  },
  {
    // No texto (1.4.11): borde del badge "vence hoy" contra la superficie.
    fg: "--color-borde-vence-hoy",
    bg: "--color-superficie",
    tamano: "grande",
    nota: "Borde de estado vence-hoy (.badge-estado[data-estado=vence-hoy]) - no texto, 3:1",
  },
  {
    // No texto (1.4.11): anillo de foco contra las 3 superficies donde
    // aparece (fondo de página, tarjetas/flyouts, riel/barra inferior).
    fg: "--color-foco",
    bg: "--color-fondo",
    tamano: "grande",
    nota: "Anillo de foco (:focus-visible global, riel, barra inferior) - no texto, 3:1",
  },
  {
    fg: "--color-foco",
    bg: "--color-superficie",
    tamano: "grande",
    nota: "Anillo de foco (:focus-visible global, riel, barra inferior) - no texto, 3:1",
  },
  {
    fg: "--color-foco",
    bg: "--color-superficie-baja",
    tamano: "grande",
    nota: "Anillo de foco (:focus-visible global, riel, barra inferior) - no texto, 3:1",
  },
  {
    // Texto del :hover de la barra inferior (color-texto) sobre su fondo.
    fg: "--color-texto",
    bg: "--color-superficie-baja",
    tamano: "normal",
    nota: "Barra inferior: hover vs fondo",
  },
  {
    // No texto (1.4.11): summary y enlaces sobre secciones alternas
    // (p. ej. secuencias en trimestre-N-practica). Es el par más justo
    // en claros: menta-tecnologico ~3.13, fin-de-curso ~3.42.
    fg: "--color-foco",
    bg: "--color-superficie-alterna",
    tamano: "grande",
    nota: "Anillo de foco sobre secciones alternas (summary/enlaces en .seccion--alterna) - no texto, 3:1",
  },
  {
    // Texto en negrita del banner contra su fondo (13 px bold, 4.5:1).
    fg: "--color-texto",
    bg: "--color-superficie-alterna",
    tamano: "normal",
    nota: "Texto en negrita del banner de trimestre (.banner-trimestre strong)",
  },
  {
    // fg literal (no una variable --color-*): #2A1D02 no está formalizado
    // como token porque es un solo uso (ver comentario junto a
    // #toast-modo-demo en css/style.css) — mismo texto oscuro que ya usa
    // .toast[data-tipo="advertencia"]/.badge-estado[data-estado="pendiente"]
    // sobre este mismo fondo, así que no es un color nuevo sin precedente,
    // solo uno que nunca se guardó en una variable.
    fg: "#2A1D02",
    bg: "--color-toast-advertencia",
    tamano: "normal",
    nota: "Texto del toast persistente de Modo Demo (#toast-modo-demo) sobre --color-toast-advertencia",
  },
  {
    fg: "#2A1D02",
    bg: "--color-estado-pendiente",
    tamano: "normal",
    nota: "Contador Por hacer de Trabajos (.contador-trabajo[data-estado=pendiente]) y .badge-estado pendiente",
  },
  {
    fg: "#04211D",
    bg: "--color-estado-completado",
    tamano: "normal",
    nota: "Contador Entregado de Trabajos (.contador-trabajo[data-estado=completada]) y .badge-estado completada",
  },
  {
    fg: "--color-borde-activo",
    bg: "--color-superficie",
    tamano: "grande",
    nota: "Anillo del contador activo de Trabajos (.contador-trabajo[aria-pressed=true]) - no texto, 3:1",
  },
  {
    fg: "--color-borde-activo",
    bg: "--color-fondo",
    tamano: "grande",
    nota: "Anillo del contador activo de Trabajos sobre el fondo de <main> - no texto, 3:1",
  },
  {
    fg: "--color-texto",
    bg: "--riel-activo-fondo",
    tamano: "normal",
    nota: "Riel plano: nombre del ítem activo (.riel__boton[aria-current=page]) sobre su fondo tonal turquesa",
  },
  {
    fg: "--color-texto-suave",
    bg: "--color-superficie-baja",
    tamano: "normal",
    nota: "Riel plano: nombre del ítem en reposo sobre el fondo del riel",
  },
  {
    fg: "--color-texto",
    bg: "--riel-hover-fondo",
    tamano: "normal",
    nota: "Riel plano: nombre del ítem en hover/foco sobre su fondo neutro",
  },
  {
    fg: "--riel-activo-barra",
    bg: "--riel-activo-fondo",
    tamano: "grande",
    nota: "Riel plano: barra de 4px del ítem activo sobre su fondo tonal - no texto, 3:1",
  },
  {
    fg: "--color-primario-texto",
    bg: "--color-primario",
    tamano: "normal",
    nota: "Pestañas de trimestre: pestaña activa ([aria-current=page]) y su anillo de foco interior",
  },
  {
    fg: "--color-texto",
    bg: "--color-superficie",
    tamano: "normal",
    nota: "Pestañas de trimestre: pestaña inactiva",
  },
  {
    fg: "--color-texto",
    bg: "--pestana-hover-fondo",
    tamano: "normal",
    nota: "Pestañas de trimestre: pestaña inactiva en hover",
  },
  {
    fg: "--color-texto-suave",
    bg: "--color-superficie",
    tamano: "normal",
    nota: "Pestañas de trimestre: pestaña bloqueada (aria-disabled)",
  },
  {
    fg: "--color-texto",
    bg: "--color-superficie-baja",
    tamano: "normal",
    nota: "Menú de Ajustes del riel: filas (Tema, Ver como, etiqueta de Tamaño de texto) y botones A−/A+ sobre el fondo del popover",
  },
  {
    fg: "--color-texto",
    bg: "--riel-activo-fondo",
    tamano: "normal",
    nota: "Menú de Ajustes del riel: segmento activo (nivel de texto) del control A− | Normal | A+",
  },
  {
    fg: "--color-texto",
    bg: "--riel-hover-fondo",
    tamano: "normal",
    nota: "Menú de Ajustes del riel: fila Tema en hover/foco y nombre del tema actual",
  },
  {
    fg: "--color-texto-suave",
    bg: "--color-superficie-baja",
    tamano: "normal",
    nota: "Riel plano: rótulos de sección (MI CURSO / AYUDA / CUENTA, 11px)",
  },
  {
    fg: "--color-texto",
    bg: "--color-superficie",
    tamano: "normal",
    nota: "Inicio, tarjeta Mi semana: título, frase al pie y leyenda sobre la tarjeta",
  },
  {
    fg: "--color-texto",
    bg: "--color-superficie-baja",
    tamano: "normal",
    nota: "Inicio: mosaicos de día de Mi semana y chips de accesos (.atajo-chip)",
  },
  {
    fg: "--color-primario-texto",
    bg: "--color-primario",
    tamano: "normal",
    nota: "Inicio, Mi semana: mosaico de hoy relleno",
  },
  {
    fg: "--color-lectura-leido-texto",
    bg: "--color-lectura-leido-fondo",
    tamano: "normal",
    nota: "Estado de lectura Leído (.lectura-estado)",
  },
  {
    fg: "--color-lectura-curso-texto",
    bg: "--color-lectura-curso-fondo",
    tamano: "normal",
    nota: "Estado de lectura En curso (.lectura-estado)",
  },
  {
    fg: "--color-lectura-pendiente-texto",
    bg: "--color-lectura-pendiente-fondo",
    tamano: "normal",
    nota: "Estado de lectura Pendiente (.lectura-estado)",
  },
];

// Orden del selector de 13 temas (TEMAS_DISPONIBLES en js/main.js).
// Cualquier otro bloque completo :root[data-theme="..."] del CSS (los 7
// temas de evento) tambien se evalua y cuenta para el exit code.
const TEMAS_SELECTOR = [
  "claro",
  "oscuro",
  "arcade-neon",
  "gamer-rgb",
  "cyberpunk-gold",
  "galaxia",
  "rosa-pastel",
  "bosque-calido",
  "menta-tecnologico",
  "editorial-sepia",
  "atardecer-volcanico",
  "laboratorio-ciencia",
  "terminal-cian",
];

const UMBRAL = { normal: 4.5, grande: 3.0 };

// ---------------------------------------------------------------------
// Extracción de tokens desde style.css
// ---------------------------------------------------------------------

function extraerDeclaraciones(bloque) {
  const props = {};
  const re = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let m;
  while ((m = re.exec(bloque)) !== null) {
    props[m[1]] = m[2].trim();
  }
  return props;
}

function parsearCss(cssTexto) {
  // Quita comentarios primero: los bloques :root pueden traer comentarios
  // largos entre declaraciones y no deben confundir el parseo por llaves.
  const sinComentarios = cssTexto.replace(/\/\*[\s\S]*?\*\//g, "");

  // :root { ... } global (fallback de tokens que no cambian por tema,
  // p.ej. --color-turquesa por defecto para claro/oscuro).
  const globalTokens = {};
  const reGlobal = /:root\s*\{([^{}]*)\}/g;
  let mg;
  while ((mg = reGlobal.exec(sinComentarios)) !== null) {
    Object.assign(globalTokens, extraerDeclaraciones(mg[1]));
  }

  // :root[data-theme="X"] { ... } por tema — puede haber varios bloques
  // para el mismo tema (overrides puntuales más abajo en el archivo);
  // se van fusionando en orden de aparición, igual que la cascada CSS.
  const temaTokens = {};
  const reTema = /:root\[data-theme=["']([\w-]+)["']\]\s*\{([^{}]*)\}/g;
  let mt;
  while ((mt = reTema.exec(sinComentarios)) !== null) {
    const nombre = mt[1];
    const decls = extraerDeclaraciones(mt[2]);
    temaTokens[nombre] = Object.assign(temaTokens[nombre] || {}, decls);
  }

  return { globalTokens, temaTokens };
}

// ---------------------------------------------------------------------
// Resolución de var(--token, fallback) contra el mapa fusionado del tema
// ---------------------------------------------------------------------

// Soporta la única forma de color-mix() que el CSS del proyecto genera:
// dos var() con UN porcentaje explícito en el primer color (el resto va
// al segundo, igual que la spec). No es un motor de CSS genérico — si
// aparece otra forma (colores literales, dos porcentajes, "in oklch",
// etc.) se deja pasar sin resolver a propósito en vez de adivinar.
const RE_COLOR_MIX = /^color-mix\(\s*in\s+srgb\s*,\s*var\((--[\w-]+)\)\s+(\d+(?:\.\d+)?)%\s*,\s*var\((--[\w-]+)\)\s*\)$/;

function resolverValor(valor, mapa, profundidad = 0) {
  if (profundidad > 10) return null; // corta ciclos/cadenas rotas
  const v = valor.trim();

  const mMix = RE_COLOR_MIX.exec(v);
  if (mMix) {
    const [, refA, pctStr, refB] = mMix;
    const colorA = resolverValor(`var(${refA})`, mapa, profundidad + 1);
    const colorB = resolverValor(`var(${refB})`, mapa, profundidad + 1);
    const rgbA = hexARgb(colorA || "");
    const rgbB = hexARgb(colorB || "");
    if (!rgbA || !rgbB) return null;
    const p = parseFloat(pctStr) / 100;
    const mezclar = (a, b) => Math.round(a * p + b * (1 - p));
    const r = mezclar(rgbA.r, rgbB.r);
    const g = mezclar(rgbA.g, rgbB.g);
    const b = mezclar(rgbA.b, rgbB.b);
    return "#" + [r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("");
  }

  const m = /^var\(\s*(--[\w-]+)\s*(?:,\s*([\s\S]+))?\)$/.exec(v);
  if (!m) return v;
  const [, ref, fallback] = m;
  if (Object.prototype.hasOwnProperty.call(mapa, ref)) {
    return resolverValor(mapa[ref], mapa, profundidad + 1);
  }
  if (fallback !== undefined) {
    return resolverValor(fallback, mapa, profundidad + 1);
  }
  return null;
}

function resolverToken(nombreToken, mapa) {
  if (!Object.prototype.hasOwnProperty.call(mapa, nombreToken)) return null;
  return resolverValor(mapa[nombreToken], mapa);
}

// PARES_CONTRASTE normalmente trae nombres de variable ("--color-x"),
// pero también acepta un hex literal ("#2A1D02") para el caso de un
// color de un solo uso que nunca se formalizó como token — mismo valor
// en los 10 temas por definición (no varía por tema porque no es var()).
function resolverTokenOLiteral(tokenOLiteral, mapa) {
  if (tokenOLiteral.startsWith("#")) return tokenOLiteral;
  return resolverToken(tokenOLiteral, mapa);
}

// ---------------------------------------------------------------------
// Contraste WCAG (luminancia relativa real, no aproximación)
// ---------------------------------------------------------------------

function hexARgb(hex) {
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) {
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function luminanciaRelativa({ r, g, b }) {
  const canal = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const R = canal(r);
  const G = canal(g);
  const B = canal(b);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function ratioContraste(hex1, hex2) {
  const c1 = hexARgb(hex1);
  const c2 = hexARgb(hex2);
  if (!c1 || !c2) return null;
  const l1 = luminanciaRelativa(c1);
  const l2 = luminanciaRelativa(c2);
  const claro = Math.max(l1, l2);
  const oscuro = Math.min(l1, l2);
  return (claro + 0.05) / (oscuro + 0.05);
}

// ---------------------------------------------------------------------
// Reporte
// ---------------------------------------------------------------------

function evaluarTema(nombreTema, mapaFusionado) {
  const filas = [];
  for (const par of PARES_CONTRASTE) {
    const fgValor = resolverTokenOLiteral(par.fg, mapaFusionado);
    const bgValor = resolverTokenOLiteral(par.bg, mapaFusionado);

    if (!fgValor || !bgValor) {
      filas.push({
        ...par,
        estado: "sin-datos",
        detalle: `token no encontrado: ${!fgValor ? par.fg : par.bg}`,
      });
      continue;
    }

    const ratio = ratioContraste(fgValor, bgValor);
    if (ratio === null) {
      filas.push({
        ...par,
        estado: "sin-datos",
        detalle: `valor no es color hex resoluble (${par.fg}=${fgValor}, ${par.bg}=${bgValor})`,
      });
      continue;
    }

    const umbral = UMBRAL[par.tamano];
    filas.push({
      ...par,
      estado: ratio >= umbral ? "pasa" : "falla",
      ratio,
      umbral,
      fgValor,
      bgValor,
    });
  }
  return filas;
}

function imprimirTema(nombreTema, filas, esBonus) {
  const etiqueta = esBonus ? `${nombreTema} (evento/recompensa, fuera del selector de 10)` : nombreTema;
  console.log(`\n=== Tema: ${etiqueta} ===`);
  for (const fila of filas) {
    const parTxt = `${fila.fg} sobre ${fila.bg} [${fila.tamano}]`;
    if (fila.estado === "sin-datos") {
      console.log(`  ⚠️  ${parTxt} — ${fila.detalle}`);
    } else if (fila.estado === "pasa") {
      console.log(
        `  ✅ ${parTxt} — ${fila.ratio.toFixed(2)}:1 (mínimo ${fila.umbral}:1) — ${fila.nota}`
      );
    } else {
      console.log(
        `  ❌ ${parTxt} — ${fila.ratio.toFixed(2)}:1 (mínimo ${fila.umbral}:1, faltan ${(fila.umbral - fila.ratio).toFixed(2)}) — ${fila.fgValor} sobre ${fila.bgValor} — ${fila.nota}`
      );
    }
  }
}

function main() {
  let cssTexto;
  try {
    cssTexto = fs.readFileSync(RUTA_CSS, "utf8");
  } catch (err) {
    console.error(`No se pudo leer ${RUTA_CSS}: ${err.message}`);
    process.exit(1);
  }

  const { globalTokens, temaTokens } = parsearCss(cssTexto);

  const nombresDisponibles = Object.keys(temaTokens);
  const temasSelector = TEMAS_SELECTOR.filter((t) => nombresDisponibles.includes(t));
  const temasFaltantes = TEMAS_SELECTOR.filter((t) => !nombresDisponibles.includes(t));
  // Temas de evento/recompensa: bloques completos (con --color-fondo) que
  // no estan en el selector. Se evaluan igual que los del selector y SI
  // cuentan para el exit code. Los bloques parciales se omiten.
  const temasExtra = nombresDisponibles.filter(
    (t) => !TEMAS_SELECTOR.includes(t) && temaTokens[t]["--color-fondo"]
  );
  const temasEvaluar = [...temasSelector, ...temasExtra];

  if (temasFaltantes.length) {
    console.log(
      `⚠️  No se encontraron bloques :root[data-theme="..."] para: ${temasFaltantes.join(", ")}`
    );
  }

  let huboFallo = false;
  let totalPares = 0;
  let totalFallos = 0;
  let totalSinDatos = 0;

  console.log("Validación de contraste WCAG AA — paleta institucional Tecno10mixta");
  console.log(`Umbrales: texto normal >= 4.5:1 · texto grande/bold >= 3:1`);

  for (const nombreTema of temasEvaluar) {
    const mapaFusionado = { ...globalTokens, ...temaTokens[nombreTema] };
    const filas = evaluarTema(nombreTema, mapaFusionado);
    imprimirTema(nombreTema, filas, temasExtra.includes(nombreTema));
    for (const f of filas) {
      totalPares++;
      if (f.estado === "falla") {
        huboFallo = true;
        totalFallos++;
      } else if (f.estado === "sin-datos") {
        totalSinDatos++;
      }
    }
  }

  console.log(
    `\nResumen: ${totalPares} pares evaluados en ${temasEvaluar.length} temas (${temasSelector.length} del selector + ${temasExtra.length} de evento/recompensa) · ${totalFallos} fallo(s) · ${totalSinDatos} sin datos`
  );

  process.exit(huboFallo ? 1 : 0);
}

main();
