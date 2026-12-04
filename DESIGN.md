---
name: Academic Log System
description: Class portal for Educación Tecnológica 3°C/3°E — light "Bitácora" and dark "Sala de Mando" personas over one institutional navy/turquoise identity.
colors:
  navy: "#1B3A6B"
  navy-suave-oscuro: "#24467F"
  navy-suave-claro: "#163058"
  turquesa: "#14B8A6"
  texto-sobre-navy: "#E8EEF4"
  texto-sobre-navy-suave: "#C7D4E4"
  fondo-oscuro: "#0D1B2A"
  fondo-claro: "#F5F7FA"
  superficie-oscuro: "#14243B"
  superficie-claro: "#FFFFFF"
  superficie-alterna-oscuro: "#101E31"
  superficie-alterna-claro: "#ECF1F6"
  borde-oscuro: "#223753"
  borde-claro: "#D6DEE8"
  texto-oscuro: "#E8EEF4"
  texto-claro: "#1B2A3A"
  texto-suave-oscuro: "#A9BBD1"
  texto-suave-claro: "#4A5A6C"
  texto-sobre-acento-oscuro: "#04211D"
  texto-sobre-acento-claro: "#FFFFFF"
  estado-completado: "#54F8D7"
  estado-progreso: "#E98000"
  estado-pendiente: "#FFB77D"
  estado-vencido: "#BA1A1A"
  foco-oscuro: "#14B8A6"
  foco-claro: "#1B3A6B"
  urgencia: "#D64545"
  exito: "#3FA34D"
  advertencia: "#E0A526"
  neutro-general: "#5C6F84"
  neutro-general-texto: "#F2F5F8"
typography:
  headline:
    fontFamily: "Quicksand, Trebuchet MS, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(24px, 3vw, 32px)"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Quicksand, Trebuchet MS, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.43
rounded:
  sm: "4px"
  input: "6px"
  default: "8px"
  content-card: "10px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  full: "9999px"
spacing:
  base: "8px"
  gutter: "24px"
  margen-mobile: "16px"
  margen-desktop: "40px"
  ancho-max: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.turquesa}"
    textColor: "{colors.texto-sobre-acento-oscuro}"
    rounded: "{rounded.full}"
    padding: "0.65rem 1.4rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.texto-oscuro}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.1rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.turquesa}"
    rounded: "{rounded.full}"
    padding: "0.3rem 0.75rem"
  card:
    backgroundColor: "{colors.superficie-oscuro}"
    textColor: "{colors.texto-oscuro}"
    rounded: "{rounded.lg}"
    padding: "1.1rem 1.2rem"
  badge-status-completado:
    backgroundColor: "{colors.estado-completado}"
    textColor: "#04211D"
    rounded: "{rounded.full}"
    padding: "0.15rem 0.55rem"
  badge-status-pendiente:
    backgroundColor: "{colors.estado-pendiente}"
    textColor: "#2A1D02"
    rounded: "{rounded.full}"
    padding: "0.15rem 0.55rem"
  badge-status-atrasada:
    backgroundColor: "{colors.estado-vencido}"
    textColor: "{colors.texto-sobre-navy}"
    rounded: "{rounded.full}"
    padding: "0.15rem 0.55rem"
  input:
    backgroundColor: "{colors.fondo-oscuro}"
    textColor: "{colors.texto-oscuro}"
    rounded: "6px"
    padding: "0.6rem 0.75rem"
---

# Design System: Academic Log System

## Overview

**Creative North Star: "The Academic Log System"**

The site already names its own two moods in code comments, and DESIGN.md keeps that framing rather than inventing a new one: **Bitácora** (logbook) for light mode, **Sala de Mando** (command room) for dark mode. Both are the same institutional identity — navy (#1B3A6B) and turquoise (#14B8A6), Quicksand headlines over Inter body text, everything rounded and pill-shaped — just lit differently. Bitácora reads as a paper logbook open on a desk: warm off-white surfaces, ink-dark text. Sala de Mando reads as the same logbook under a console lamp at night: deep navy surfaces, glowing turquoise accents.

The mood is warm and encouraging, not corporate-institutional: this is a 3°C/3°E classroom portal for teenagers, so the navy/turquoise institutional palette is softened by fully-rounded corners, pill buttons and badges everywhere, and a status-color vocabulary (mint/orange/red) that makes progress feel like a game log rather than a spreadsheet. Components are tactile — generous padding, soft single-tier shadows, a consistent hover lift — built for comfortable tapping on a phone in a school hallway as much as a desktop at home.

**Key Characteristics:**
- Two-persona theming (Bitácora/light, Sala de Mando/dark) is the institutional core — hue never changes between these two, only which surface/text roles are dark vs. light. The site ships a **20-theme system** in total: 13 in the public "Elegir tema" picker (4 free Destacados + 9 trimester-gated reward themes, locked until unlocked) plus 7 event personas exclusive to the teacher panel (absent from `TEMAS_DISPONIBLES`); see **Theming** below.
- Flat-by-default surfaces with exactly one soft ambient shadow tier, no elevation ramp.
- Pill shape (full radius) as the default form for anything actionable: buttons, tabs, badges.
- A dedicated 4-color status vocabulary (completado/progreso/pendiente/vencido) reserved strictly for progress and rubric state, never decoration.
- Left-border accent stripes (4px) used repeatedly as a lightweight categorization device instead of full-color card fills.

## Colors

Two brand hues — navy and turquoise — carry the institutional identity; everything else is a semantic status color with one narrowly-scoped job.

### Primary
- **Institutional Navy** (`#1B3A6B`): the one color that never changes between themes. Header, hero, footer, sidebar active-nav accents, and every light-mode fallback for turquoise (see the Light-Mode Turquoise Rule below).
- **Navy Soft — Sala de Mando** (`#24467F`, dark mode only): hero gradient's second stop in dark mode.
- **Navy Soft — Bitácora** (`#163058`, light mode only): hero gradient's second stop in light mode.

### Secondary
- **Vivid Turquoise** (`#14B8A6`): the single accent hue, used everywhere for interactive emphasis — active tabs, focus rings (in the institutional Sala de Mando theme; every theme resolves its own, see Focus ring below), checklist checkmarks, hover states, badges, the floating back-to-top button. Always paired with dark text (`#04211D`) in dark mode; in light mode it steps aside for navy wherever it would sit as a solid fill behind text (see Named Rule below).

### Neutral
- **Bitácora Paper** (`#F5F7FA` background / `#FFFFFF` surface, light mode): warm-neutral page background and card surfaces.
- **Sala de Mando Ink** (`#0D1B2A` background / `#14243B` surface, dark mode): deep navy-black page background and card surfaces.
- **Body text**: `#1B2A3A` (light) / `#E8EEF4` (dark); soft/secondary text: `#4A5A6C` (light) / `#A9BBD1` (dark).
- **Borders/dividers**: `#D6DEE8` (light) / `#223753` (dark).

### Named Rules
**The Light-Mode Turquoise Rule.** Turquoise as a solid fill behind white/light text fails WCAG AA in light mode (~2.5:1 measured, repeatedly, across the codebase). Wherever a component would use turquoise as a solid background with light text — buttons, active tabs, filled badges, the checklist checkbox, the back-to-top button — light mode swaps to navy fill + light text instead (`~9.6:1`+). Turquoise itself is never removed from light mode; it stays as text color, border, and accent-on-dark-surface, since those pairings already pass.

**The Status-Color Exclusivity Rule.** The four status colors (`estado-completado` mint, `estado-progreso` orange, `estado-pendiente` light orange, `estado-vencido` red) exist for exactly one job: progress bars, completion badges, rubric-level indicators, and calendar day-types that reuse those same semantics. Never repurpose one as a decorative accent — a new mint highlight on an unrelated card would silently read as "completed" to a returning student.

## Theming

The two-persona system above (Bitácora/Sala de Mando) is the institutional core — the identity every other persona is a variation of. Beyond it, the site ships a **20-theme system**, switched via `data-theme` on `:root`:

- **Public "Elegir tema" picker** (`TEMAS_DISPONIBLES`, 13 personas):
  - **4 "⭐ Destacados"** (`SLUGS_TEMAS_DESTACADOS`), free from the start, no lock: Claro (Bitácora), Oscuro (Sala de Mando), Gamer RGB (headline font: Rajdhani, self-hosted, static 600/700 files), Menta Tecnológico.
  - **9 "Más temas"** — one shared reward system (`TRIMESTRE_POR_TEMA_RECOMPENSA`), rendered inside the same picker's collapsed section with a 🔒 lock icon until unlocked for the student's grupo, governed from the teacher panel's Apariencia → "🏆 Temas de recompensa" module, which inserts/deletes rows in Supabase's `temas_desbloqueados_grupo` per grupo (`ejecutarCambioTemaRecompensa()`), grouped 3-per-trimestre:
    - **Trimestre 1**: Arcade Neón, Cyberpunk Gold, Galaxia.
    - **Trimestre 2**: Rosa Pastel (headline font: Fredoka, self-hosted, single variable file spanning weight 600–700), Bosque Cálido (headline font: Fraunces, self-hosted, single variable file spanning weight 600–700), Editorial Sepia (headline font: Playfair Display, self-hosted, single variable file spanning weight 600–700).
    - **Trimestre 3**: Atardecer Volcánico (headline font: Anton, self-hosted, single variable file spanning weight 400–900 so 600/700 render the real glyph instead of triggering synthetic bold), Laboratorio de Ciencia, Terminal Cian (the only theme that overrides both `--font-encabezados` and `--font-cuerpo`: IBM Plex Mono, self-hosted, static 400/600 files).
- **7 seasonal event personas** (`EVENTOS_DISPONIBLES`), entirely separate from `TEMAS_DISPONIBLES` — toggled from the teacher panel's Apariencia module rather than the public picker (`config_sitio.tema_evento_activo`, deliberately absent from `TEMAS_DISPONIBLES`/`construirGridTemas()`): Navidad, Día de Muertos, Regreso a Clases, Independencia, Amor y Amistad, Día del Maestro, Fin de Curso.

### Named Rules

**The Theme-Owns-Its-Accent Rule.** Every theme redefines `--color-primario` and `--color-turquesa` (and its own `--color-fondo`/`--color-superficie` pair) to its own hue — Arcade Neón's violet, Cyberpunk Gold's gold, Bosque Cálido's green, and so on. This is deliberate, not drift: the Colors section's "navy and turquoise are the only two brand hues" rule describes the *institutional* Bitácora/Sala de Mando core, not every persona layered on top of it.

**Per-theme decoration is exempt from the two-hue rule.** When `body.patrones-activos` is on, a theme may add its own one-off decorative accents — a glow behind the hero, confetti, flag stripes — scoped strictly inside that theme's own `:root[data-theme="…"]` block. These are picked to match that theme's own hue, or, for the seasonal personas, a real-world reference (Independencia's green/red are Mexico's flag colors; Navidad's gold reads as string-light gold). A literal decorative color living inside a `[data-theme]` block is expected and does not need to resolve to navy or turquoise; the same literal living *outside* one still does.

The theme picker's own preview card (`.tema-tarjeta__swatch`) uses a `rgba(0,0,0,.15–.4)` shadow/emoji-plate — a utilitarian effect scoped to that one component, not part of any theme's visible palette.

### Print Output

`#plantilla-impresion-progreso` (the printable progress report) forces black text on white regardless of the active theme — paper has no light/dark mode. This is the one place theming is deliberately bypassed.

## Typography

**Headline Font:** Quicksand (self-hosted woff2, weights 400–700), with Trebuchet MS → Segoe UI → system sans as offline fallback.
**Body Font:** Inter (self-hosted woff2, weights 400–700), with Segoe UI → system sans as offline fallback.

**Character:** Quicksand's rounded geometric letterforms give headings a friendly, slightly playful voice that still reads as legible and structured; Inter carries the actual class content (rubrics, task descriptions, dates) in a plain, highly-legible body face. Both fonts are self-hosted specifically so the site keeps working with no network connection — an offline-first commitment worth preserving in any new work.

### Hierarchy
- **Headline** (700, 24px→32px at ≥1024px, line-height 30px→40px): section titles (`<h2>`), page-level headings.
- **Title** (600, 20px, line-height 28px): card and sub-section titles (`<h3>` in cards, FAQ questions).
- **Body** (400, 16px, line-height 24px): default running text, rubric descriptions, task copy.
- **Label** (600, 14px, line-height 20px): sidebar nav links, form labels, small UI text; a smaller 12px/500-weight label variant exists for badges and micro-copy.

### Type Scale — `--tamano-fuente-*` / `--tamano-icono-*` tokens

The four roles above were prose-only for most of the project's life: the values existed as a convention, but every one of the 289 `font-size` declarations in `css/style.css` was a hand-typed literal, including the ones that already matched the documented ramp. A later audit found 34% of all `font-size` usages had drifted off that ramp into near-duplicate values competing for the same visual role. This session turned the ramp into an actual token system — all `rem`-based (never `px`) so every role keeps scaling with `--escala-texto`, the site's text-size accessibility control:

| Token | Value | Role |
|---|---|---|
| `--tamano-fuente-contador-insignia` | 0.6rem (9.6px) | Circular badge counter (sidebar) |
| `--tamano-fuente-meta-micro` | 0.75rem (12px) | Micro-chrome: eyebrows, small dates, tiny badges |
| `--tamano-fuente-encabezado-tabla` | 0.72rem (11.5px) | Admin table headers (6 tables) |
| `--tamano-fuente-label-sm` | 0.75rem (12px) | Badges / micro-copy (`.label-sm`) |
| `--tamano-fuente-secundario` | 0.8rem (12.8px) | De facto secondary text — the single most-used role on the site |
| `--tamano-fuente-accion` | 0.95rem (15.2px) | Action buttons + assorted sub-headers |
| `--tamano-fuente-cuerpo` | 1rem (16px) | Body |
| `--tamano-fuente-subtitulo-tarjeta` | 1.05rem (16.8px) | `h3`/`h4` across 8 card families |
| `--tamano-fuente-titulo-modal` | 1.1rem (17.6px) | Modal titles (12 modals) |
| `--tamano-fuente-cuerpo-lg` | 1.125rem (18px) | Large body (`.body-lg`) |
| `--tamano-fuente-titular` | 1.25rem (20px) | Headline (`.headline-sm`) |
| `--tamano-fuente-avatar-hero` | 1.8rem (28.8px) | Hero `h2` + avatar fallback initial |
| `--tamano-fuente-display` | 2rem (32px) | Display — top of the ramp, `.headline-lg` at ≥1024px |
| `--tamano-fuente-estadistica` | 2.3rem (36.8px) | Large stat numbers (KPI cards, criteria cards) |
| `--tamano-icono-md` | 1.2rem (19.2px) | Medium icon glyph |
| `--tamano-icono-lg` | 1.3rem (20.8px) | Large icon glyph |

Several near-duplicates that were competing for the same role got consolidated into one canonical token in the process:
- `--tamano-fuente-secundario` absorbs what used to be three separate values for the same "secondary text" role: `0.82rem`, `0.78rem`, and `13px`.
- `--tamano-fuente-meta-micro` absorbs `0.7rem`, `0.65rem`, and `0.68rem`.
- `--tamano-fuente-accion` absorbs `0.92rem` (formerly a "dense-content" one-off).
- `--tamano-fuente-subtitulo-tarjeta` absorbs `1.15rem`.
- `--tamano-fuente-avatar-hero` absorbs `1.75rem`.
- `--tamano-fuente-estadistica`: `.kpi-tarjeta__valor` (2.3rem) and `.criterio-tarjeta__porcentaje` (2.2rem) were two independent values for the same "big stat number" role. 2.3rem won as canonical — it's the admin Dashboard's value, and the ~1.6px difference was confirmed visually indistinguishable on `.criterio-tarjeta__porcentaje` before switching.
- `--tamano-icono-md` absorbs the sitewide `1.2rem` icon glyph size, with one deliberate exception: `.alumnos-codigo__valor` (the Cascadia Code monospace access-code display) happens to share the same `1.2rem` value by coincidence — it's text, not an icon, so it keeps its own literal rather than being folded into the icon token.

Not every `font-size` literal in the file was tokenized — only these 16 roles. Values that appear once or twice and don't repeat a shared role (e.g. `.headline-lg`/`.headline-md` at 24px, one-off component sizes) are left as literals; folding those into a token would just be indirection with no reuse behind it.

Headings use sentence case, never Title Case or full uppercase — the conversational-academic tone is preserved by how copy is written, not forced with `text-transform`. Small labels (eyebrow text, priority badges) are the deliberate exception: uppercase with slight letter-spacing (`0.05–0.08em`) to read as tags rather than prose.

## Layout

Mobile-first, built around an 8px spacing rhythm (`--espacio-base: 8px`, gutter `24px`, mobile margin `16px`, desktop margin `40px`), with a `1200px` max content width for standard sections.

Navigation is fully swapped by breakpoint rather than just resized: below `1024px`, a fixed bottom bar (Inicio/Estudiar/Trabajos/Perfil, see Navigation) owns navigation and the page reserves `64px` of bottom padding for it; at `≥1024px`, a fixed `256px` left sidebar takes over and the page gains `256px` of left padding instead. There is no intermediate hybrid state — it's one or the other.

Content grids lean on `auto-fill`/`auto-fit` with a `minmax()` floor (`220–280px` depending on card type) rather than fixed column counts, so trimester cards, task cards, and video cards reflow naturally from one column on phones to a multi-column grid on desktop without explicit breakpoint-by-breakpoint column rules. The one deliberate exception is the "importante" announcement card, which spans 2 grid columns on desktop and collapses to 1 on narrow screens (`≤640px`) — a bento-style emphasis device for urgent avisos.

## Elevation & Depth

Flat-by-default: a single soft ambient shadow token (`--sombra`) is reused everywhere a surface needs to lift off the page — cards, the sticky header, modals, the calendar panel — rather than a multi-tier elevation ramp. Depth communicates "this is a distinct surface," not "this is more important than that."

### Shadow Vocabulary
- **Ambient (`--sombra`)** — dark: `0 8px 24px rgba(0, 0, 0, 0.35)`; light: `0 8px 20px rgba(27, 58, 107, 0.12)` (tinted navy instead of pure black, since a pure-black shadow reads as muddy against Bitácora's warm paper background). Used uniformly on every card, header, and modal.
- **Completion glow** (dark mode only, `0 0 10px var(--color-estado-completado)`): the one deviation from flat-by-default, applied only to the "project completed" badge. It's celebratory, not structural — a glow instead of a shadow, marking an achievement rather than lifting a surface.

### Named Rules
**The One-Shadow Rule.** Every resting surface uses the same ambient shadow token. Don't invent a second elevation tier for a "more important" card — reach for color, border, or the confirmed hover lift (`translateY(-4px)` + border→turquoise) instead.

## Shapes

Rounded and pill-heavy throughout: a six-step radius scale (`4px / 8px / 12px / 16px / 24px / full`) covers everything from small badges to the sidebar, with `full` (`9999px`) as the default for anything clickable — buttons, tabs, badges, the custom checkbox's rounded corners.

Left-border accent stripes (`4px solid`) are a recurring lightweight categorization device — announcement priority, temario/rúbricas group headers, rubric level items, calendar event cards — used instead of tinting the whole card, so the accent reads as a tag rather than repainting the surface.

**Nested radius.** A few components round an inner element slightly less than its container instead of matching it exactly — the graded-submission preview (`.entrega__formulario iframe`, `6px`) sits inside its `10px` form panel, and rubric group items nest an `8px` icon inside their `10px` card (see Cards below). The inner curve reads gentler than the outer one on purpose; it's not a mismatched value.

**Message-bubble tail.** `.tarjeta-docente__mensaje` and `.cuenta-mensaje` round only their trailing corners (`0 6px 6px 0`) to read as a speech-bubble tail pointing at their sender. The one deliberate asymmetric radius in the system, reserved for that one component family.

**Seasonal confetti.** Event-theme confetti pieces (`.confeti-regresoaclases`, `.confeti-independencia`) use a near-zero `1px` radius — barely-softened rectangles rather than the site's usual rounded/pill vocabulary, since real confetti reads as angular. Part of the same per-theme decoration exemption as Theming above, not a break from the radius scale.

## Components

Buttons, cards, and badges share one tactile, rounded language: soft shadows, pill or generously-rounded corners, and a consistent lift-on-hover.

### Buttons
- **Shape:** pill (`border-radius: 9999px`) for primary/ghost actions; `12px` radius for the bordered secondary button.
- **Primary** (`.boton-enviar`, `.enlace-instrucciones`): solid turquoise fill + dark text in dark mode, `padding: 0.65rem 1.4rem` (or `0.45rem 0.9rem` for the smaller `.enlace-instrucciones`); swaps to navy fill + light text in light mode per the Light-Mode Turquoise Rule.
- **Ghost/Outline** (`.enlace-descarga`, `.boton-ver-detalle`): transparent fill, `1px` turquoise border and text at rest, fills solid turquoise (or navy in light mode) on hover/focus.
- **Secondary** (`.boton-secundario`): transparent fill, `2px` neutral border, no fill change on hover — just a border-color shift to the soft-text color. Reserved for lower-emphasis actions like "cambiar de alumno."
- **Hover / Focus:** primary/ghost buttons use `filter: brightness(1.1)`; all interactive elements share a `3px` focus-visible outline in `var(--color-foco)`, offset `2px` (see Focus ring below).

### Focus ring
- **Token:** `--color-foco`, defined per theme in `css/style.css`. It resolves to the theme's turquoise in the dark themes (3.57–14.57:1 against background, surface and low surface, per the CSS comment) and to `--color-primario` in the 9 light themes (3.31–11.27:1); validated at 3:1 (non-text) in `scripts/validate_palette.js`. Institutional values: `foco-oscuro` `#14B8A6` (Sala de Mando) and `foco-claro` `#1B3A6B` (Bitácora).
- **Alias:** `--color-focus-outline: var(--color-foco)` is kept so the ~15 older rules that use that name did not have to change. The fixed orange `#FF8C00` that used to back it was removed in Etapa 3C (it gave 2.0–2.3:1 in the 9 light themes); orange is no longer used for focus anywhere. (`#FF8C00` still appears as a decorative color inside the Día de Muertos SVG icon, unrelated to focus.)
- **Recipe:** `outline: 3px solid var(--color-foco); outline-offset: 2px`. Elements without a native tab stop that receive programmatic focus (anchor targets, loading/error states) get a temporary `tabindex="-1"` and no extra ring style: the global outline applies.

### Cards / Containers
- **Corner Style:** `16px` (`--radio-lg`) for feature cards (aviso, trimestre, generic `.tarjeta`); `10px` for content cards (temario, video, rubric group items use a nested `8px`).
- **Background:** surface color per theme (`#14243B` dark / `#FFFFFF` light).
- **Shadow Strategy:** the single ambient shadow token (see Elevation & Depth); no card ever stacks a second shadow.
- **Border:** `1px solid` border color, with a `4px` left accent stripe on category cards (avisos, calendar events).
- **Hover:** `translateY(-4px)` lift + border-color shifts to turquoise — the one shared hover signature across trimester cards, temario cards, and generic tarjetas.
- **Internal Padding:** `1.1rem–2rem` depending on card density; feature cards (trimester) get the most breathing room.

### Badges
- **Style:** small pills (`border-radius: 9999px`), `0.15–0.25rem` vertical / `0.55–0.7rem` horizontal padding, `700` weight, `11–13px` size.
- **Roles:** priority (`importante` red / `recordatorio` turquoise-or-navy / `general` slate), status (`completada`/`entregada`/`finalizado` mint, `pendiente` light-orange, `vence-hoy` and `atrasada` on a surface fill with a 2px outline border and a corner dot — see Status vocabulary under Trabajos page and the Status-Color Exclusivity Rule), plus plain group/unit tags in navy fill.

### Inputs / Fields
- **Style:** `1px` border, `6px` radius, background matches the page background (not the card surface) so fields read as "cut into" the form. The same `6px` also covers small interactive/utility elements that share an input's visual weight without being a literal `<input>` — calendar day cells (`.calendario__dia`), file-evidence previews (`.evidencia-preview`), the auto-save status pill (`.entrega__actualizacion-automatica`).
- **Focus:** shared focus-visible ring (`var(--color-foco)`), `3px` outline, `2px` offset.
- **Custom checkbox** (checklist): `20×20px`, `5px` radius, `2px` border; unchecked is outline-only, checked fills solid (turquoise/mint dark mode, navy light mode) with a hand-drawn checkmark built from two rotated border segments rather than an icon font or SVG.

### Navigation
- **Desktop (`≥1024px`):** fixed `256px` left sidebar, logo desaturated to grayscale as an institutional "seal," nav links `14px`/600-weight with a `3px` left border that lights up (turquoise/secondary color) on the active route.
- **Mobile (`<1024px`):** fixed bottom bar (`.barra-inferior`, hidden at `≥1024px` where the sidebar/riel takes over), 4 real `<a>` links in this order: **Inicio** (`index.html`, 🏠), **Estudiar** (📘, `data-enlace="estudiar"`, fallback `href` `trimestre-1.html`), **Trabajos** (📝, `data-enlace="trabajos"`, fallback `href` `trimestre-1-practica.html`), **Perfil** (`cuenta.html`, `id="boton-inferior-perfil"`, `aria-label="Perfil"`). There are no bottom sheets any more: the earlier 5-option bar and its three sheets (`#sheet-inicio`, `#sheet-trimestre`, `#sheet-perfil`) plus `#sheet-backdrop` were removed from all 14 pages (`activarSheetsMovil()` and the `.bottom-sheet`/`.sheet-backdrop`/`.sheet-perfil__cabecera`/`.body--sheet-abierto` CSS were deleted in the Etapa 1B cleanup). The bar's HTML is identical on the 14 pages except for the active option; `admin.html` keeps its own 4-link bar (Inicio, Glosario, FAQ, Padres) and is not part of this pattern.
  - **Dynamic targets:** `actualizarEnlacesEstudiarTrabajos()` rewrites Estudiar/Trabajos to `trimestre-N.html` / `trimestre-N-practica.html`, where N is the page's own `TRIMESTRE_ACTUAL` if it is 1–3; otherwise the unlocked trimester; otherwise the cached one; otherwise 1.
  - **Size:** each option is `min-height: 56px` (≥ 44px touch target), label `var(--tamano-fuente-meta-micro)` (`0.75rem`, 12px), and the bar adds `env(safe-area-inset-bottom)` as bottom padding.
  - **Active option map:** `index.html` → Inicio; `trimestre-1/2/3.html` → Estudiar; `trimestre-1/2/3-practica.html` → Trabajos; `cuenta.html` → Perfil; `faq`, `guia`, `glosario`, `padres`, `progreso`, `sitemap` → none. It is marked in the static HTML with both `aria-current="page"` and `.barra-inferior__item--activo`.
  - **Active style:** text `var(--color-texto)`, `font-weight: 700` on the label, and a `3px` indicator stripe at the top (`::before`, `background-color: currentColor`); inactive options use `--color-texto-suave`. It never relies on color alone (weight + stripe). `--color-texto` was chosen over the accent because, measured against the bar background (`--color-superficie-baja`) across the 20 themes: `--color-acento` fails AA (< 4.5:1) in 9 themes (claro 2.19, rosa-pastel 2.10, bosque-calido 4.35, menta-tecnologico 2.77, editorial-sepia 3.55, dia-de-muertos 3.57, independencia 2.10, amor-y-amistad 1.67, fin-de-curso 1.27); `--md-secondary` (`#006b5a`, not redefined by any theme) gives only 2.0–2.8:1 in the 11 dark themes; `--color-texto` passes in all 20 (minimum 10.34:1, editorial-sepia).
  - **Hover:** the bar's `:hover` (pointer devices only) uses `var(--color-texto)`, the same color as the active option, so it passes in all 20 themes (minimum 10.34:1, editorial-sepia; checked by the "Barra inferior: hover vs fondo" pair in `scripts/validate_palette.js`). The active option stays distinguishable from hover by the `3px` stripe and the bold label. It replaced `--md-secondary`, which gave only 2.0–2.8:1 in the 11 dark themes.
  - **Perfil avatar:** `actualizarAvatarPerfil()` paints the student's initial (`.riel__avatar`, reduced to `1.5rem` inside `.barra-inferior__icono`) or 👤 inside `.barra-inferior__icono`, keeping the "Perfil" text visible; no `innerHTML`. On the desktop riel (`#riel-boton-perfil`) behavior is unchanged.
  - **Accepted losses until Etapa 3:** the trimester pill on mobile and the Teoría-Práctica selector that lived in the old Trimestre sheet. The shortcuts to sections came back in Trabajos as chips (Etapa 3F, see Trabajos page). Theme and text size on mobile now live in `cuenta.html` (below), not in a Perfil sheet; the group and "Estás viendo" state live in their own bar.

### Cuenta page — Personalización and Ayuda
`cuenta.html` hosts two blocks outside the login/session panels (visible with or without a session), after the session panels (Etapa 1B, group 1):
- **🎨 Personalización** (`.cuenta-personalizacion`): the theme grid (`#cuenta-tema-grid`, filled by `construirGridTemas()`) plus the text-size A−/A+ control (`[data-control-escala-texto]`, filled by `activarControlEscalaTexto()`; buttons `44×44px`, container `max-width: 20rem`). The help copy switches by session: "Se guarda en tu cuenta…" with a session, "Se guarda en este navegador." without one. This is now the mobile place to change theme and text size.
- **❓ Ayuda** (`#cuenta-ayuda`, same container class): `.boton-secundario` links to Mi progreso (`progreso.html`), Guía del alumno, Preguntas frecuentes, Glosario, Para padres and Mapa del sitio. The Mi progreso link moved here from `#panel-sesion-activa` so it is not duplicated.

### Modals
Native `<dialog>` throughout (detail modal, group-switch modal, profile modal) — `12–16px` radius, ambient shadow, `55%`-black backdrop. Deliberately never overrides `position`, since the browser's own `dialog:modal` centering (`fixed` + `inset:0` + `margin:auto`) already does the job; overriding it breaks the focus-on-open scroll behavior.

The mobile partial-height sheets (`.bottom-sheet`/`.sheet-backdrop`) no longer exist: Etapa 1B removed them from the bottom bar and their CSS and `activarSheetsMovil()` were deleted in the cleanup. Every overlay is a native `<dialog>`.

### Accordion (rúbricas / FAQ)
`<details>/<summary>` native disclosure, no JS state management needed. A turquoise chevron rotates `180deg` on open; rubric levels inside get their own left-border color per level (excelente/bueno/regular/deficiente), reusing the same status-color logic as everywhere else in the system.

## Inicio page (index.html)

### Section order
`<main id="main-content">` renders, in DOM order: `#inicio` (hero), `#progreso`, `#avisos`, `#consulta-alumno` (hidden unless an active quick poll exists for the student's group), `#progreso-trimestre` (hidden until `renderizarTarjetaProgresoTrimestre()` shows it), `#trimestres`, `#calendario`, `#informacion-curso`, `#contacto`. `#encuadre-anual`, `#perfil-docente`, `#lista-materiales` and the `.bento-portada` cells (`#horario-clases`, `#criterios-evaluacion`, `#examen-diagnostico`, `#reglamento-taller`) live inside the `#informacion-curso` plegable, not at the top level.

### Hero (`#inicio`)
- **Greeting** (`#inicio-saludo`, `.inicio-saludo__titulo`): "Hola, <first name>" (or "Hola" without a name) whenever there is a profile and `modoGrupo` is not `"visitante"`; hidden otherwise.
- **Chips** (`#inicio-datos`, `.inicio-dato`, built by `renderizarHeroInicio()`): informational `<span>`s, never focusable (no button, no `tabindex`). The row keeps a `min-height: 2rem` while the session loads (`modoGrupo === "cargando"` paints nothing) so content does not jump.
  - **Group chip.** Student (`modoGrupo === "alumno"`, group 3C/3E): `.inicio-dato--candado` with a 🔒 icon (decorative) and a screen-reader text "Tu grupo: … No se puede cambiar." Any other valid 3C/3E (teacher, visitor): "Grupo: 3°C/3°E". `grupoActual === "todos"`: "Todos los grupos". `modoGrupo === "sin-identificar"` without a valid group: "Grupo sin identificar". Otherwise: "Elige tu grupo".
  - **Trimester chip.** "Trimestre N", read from `trimestreDesbloqueado` (never written); omitted while that value is unknown or < 1. Shown for every role.
  - **Sequence chip.** "Secuencia N" from `calcularSecuenciaActual()`: the sequence of the group's next delivery (date >= today) across tareas, actividades and proyectos, using `fechas_override` (`cargarItemsHeroInicio()`, 6 s limit, falls back to the code's `DATOS_*` and repaints if the real load arrives late). Hidden when there is no upcoming delivery, when the group is not 3C/3E (no group, or "Todos"), or when the item has no "Secuencia N" in its title (Recuperación 3°C, Proyectos 3°E). Ties on date resolve to the lowest sequence number.
- Chip style: transparent fill, `1px` inset ring in `--color-primario-texto-suave` (the student's lock chip uses a `2px` ring in `--color-primario-texto`), text `--color-primario-texto`.

### Components
- **"Mi semana"** (`#mi-semana`, inside the hero): Monday–Friday always; Saturday/Sunday (`.mi-semana__dia--fin-semana`, dashed border) only if they have a delivery. Counts only pending (not yet delivered) items with a date. Today is `.mi-semana__dia--hoy` (inverted fill, thicker ring, `aria-current="date"`). A delivery is an orange dot (`.mi-semana__punto`, `--color-estado-progreso`, 📝 icon) plus a screen-reader sentence per day. Hidden without a profile or without a 3C/3E group (teacher with "Todos").
- **"Lo que te toca ahora"** (`.tarjeta-ahora`) and **"Después"** (`.lista-despues`, up to 4 rows), inside `#progreso-pendientes`: the most urgent pending item, then the next ones. Each state pairs an icon with a word (the shared `ESTADOS_ENTREGA` dictionary: Entregado, Por hacer, Vence hoy, Vencido) over `.badge-estado[data-estado]`; "Después" shows a badge only for `vence-hoy`/`atrasada`. With no pending: "Estás al día". Teacher with "Todos"/no group: "Elige un grupo (3°C o 3°E) para ver sus entregas".
- **Semáforo** (`.semaforo-progreso[data-estado]`, `calcularEstadoSemaforo()`), only with a 3C/3E group: `verde` ("Al día", left border and dot `--color-estado-completado`), `amarillo` (pending due within 3 days, `--color-estado-pendiente`), `rojo` (some pending overdue, `--color-borde-vencido`). Text always uses `--color-texto` with an emoji + word, so color is never the only signal.
- **"Tu progreso del trimestre"** (`#progreso-trimestre`, `.tarjeta-progreso-trimestre`): text + `role="progressbar"` bar for the unlocked trimester; hidden for teachers and without a profile.
- **"Ver detalle de tu progreso"** (`details.progreso-detalle`): holds `#progreso-resumen-general`, `#progreso-por-trimestre` and the link to `progreso.html`.
- **Section plegables** (`details.plegable`, `.plegable__resumen`, `.plegable__cuerpo`): "Ver calendario" in `#calendario` and "Ver información del curso" in `#informacion-curso`. Summary is `min-height: 44px` with its own ▸/▾ marker. `activarAperturaPlegablesPorAncla()` opens any closed ancestor `<details>` (or the section's own `details.plegable`) on `hashchange` and on in-page anchor clicks.

### Decisions
- `MOSTRAR_DIAGNOSTICO_EN_INICIO` (`js/main.js`, next to `CLAVE_EXAMEN_DIAGNOSTICO_POR_ALUMNO`), currently `false`: hides the `#examen-diagnostico` banner, the diagnostic row of the summary and `#nota-criterios-diagnostico` on Inicio. Reversible by setting it to `true`; `progreso.html` is unaffected.
- The "Ver progreso detallado por trimestre →" link (`.panel-progreso__enlace--texto`) uses `--color-texto` with a fixed underline instead of turquoise, also over the light theme's own rule.
- Headings inside the plegables are `<h3>` (e.g. `#horario-clases`, `#encuadre-anual`), under the section's `<h2>`.
- Inside a plegable, `.seccion--alterna` children get a transparent background (`.plegable__cuerpo > .seccion--alterna`); there is no alternating band inside it.
- Chips are informational only: no focus, no hover affordance.
- The existing group bar was not changed by this work.

### Verified contrast
Chips >= 3.54:1 (ring vs. hero, verified); text link >= 10:1 (verified). Values come from the earlier verification and were not recomputed here.

### Known open issues
None open for Inicio. Both earlier items are resolved:
- Resolved in `144d5ac` (Etapa 3E): `activarToastModoDemo()` now calls `medirPilaFija()` after showing `#toast-modo-demo`, so `--alto-pila-fija` includes the `top` offset of the group bar and anchor targets are no longer left under it. (A remaining Demo-only issue at 360 px is listed under Trabajos page.)
- Resolved in `5aca88d` (Etapa 3B): the 2px status borders of `.badge-estado[data-estado="atrasada"]` and `[data-estado="vence-hoy"]` no longer use the fixed `#BA1A1A` / `#E98000`; they take theme-aware tokens (`--color-borde-vencido`, `--color-borde-vence-hoy`, `--estilo-borde-vence-hoy`, see Trabajos page → Status vocabulary and tokens).

## Trabajos page (trimestre-N-practica.html)

Etapa 3 decisions for the three Práctica pages (`trimestre-1-practica.html`, `trimestre-2-practica.html`, `trimestre-3-practica.html`). Everything below was checked against `js/main.js`, `css/style.css` and the three HTML files; measured contrast values are from the Etapa 3 reports (Chrome) and were not recomputed here.

### Status vocabulary and tokens
- **One vocabulary.** The shared `ESTADOS_ENTREGA` dictionary in `js/main.js` (keys = `.badge-estado[data-estado]` values) gives: `completada` ✅ Entregado, `pendiente` Por hacer (no emoji), `vence-hoy` ⏰ Vence hoy, `atrasada` ⚠️ Vencido. A state is always word + icon + color, never color alone. `textoEstadoEntrega()` builds the plain-text form ("icon word", or just the word when there is no icon).
- **Exceptions that keep their own words.** Recuperación 3°C (`estadoTrabajoRecuperacion()`) keeps 📂 Abierto / 🔒 Cerrado, and reuses the shared "Vence hoy" on the due date. The diagnostic exam row (`construirFilaExamenDiagnostico()`) keeps ✅ Completada / ⏳ Pendiente because it is not a delivery.
- **Delivery link.** The link keeps the text "Entregar mi trabajo" and gets help text "Se abre Google Forms en otra pestaña." (`<p class="entrega__nota" id="entrega-ayuda">`, linked with `aria-describedby="entrega-ayuda"`, present in the 3 Práctica pages). Its selector `#entrega .enlace-instrucciones` is unchanged on purpose: `activarInterceptorEntregaDemo()` queries it.
- **Tokens** (declared once at root; light themes override two):
  - `--color-borde-vencido: var(--color-error-formulario)`: the border and dot of "Vencido". `--color-error-formulario` is already tuned per theme.
  - `--color-borde-vence-hoy: var(--color-estado-vence-hoy)` and `--estilo-borde-vence-hoy: solid`: in the dark themes this is orange `#E98000` with a solid stroke. Each of the 9 light themes overrides them with `--color-texto` and `dashed`, so "Vence hoy" does not rely on color alone there.
  - `--color-estado-vence-hoy` is an alias of `--color-estado-progreso`, not a new color.
  - `--color-foco` and the alias `--color-focus-outline`: see Focus ring under Components → Buttons.
- **Red status text** (remove-buttons, "undo" links, publish error messages and similar) uses `--color-error-formulario`, not `--color-estado-vencido` (which gave 2.01–2.83:1 as text in the 11 dark themes, per the CSS comment in commit `fad7cda`). `--color-estado-vencido` is kept for fills and dots only.
- **Badge border drawing.** For `atrasada` and `vence-hoy` the border is `outline: 2px solid/<style> <token>; outline-offset: -2px` (it takes no space and stays inside the badge). The editable badge (`.badge-estado--editable`) swaps to an inset `box-shadow` of the same token on `:hover`/`:focus-visible` so the state border is kept while the focus ring shows. The badge background is `--color-superficie` and text `--color-texto`.

### Loading and error component (`.estado-carga`)
- **Source of truth.** `estadoCargaProgreso` in `js/main.js`: `null` (no session, nothing painted), `"cargando"`, `"listo"`, `"error"`. `fijarEstadoCargaProgreso()` mirrors `"cargando"`/`"error"` into `<html data-estado-progreso>`; the CSS uses that attribute to hide (keeping their space) the badges, "X de N" counts and progress cards while the data is not reliable.
- **Rule.** A query error is never inferred from an empty list and is never painted as an empty list or "0 de N". A new student with `progreso []` is a valid `"listo"` state.
- **Timeout.** `LIMITE_CARGA_PROGRESO_MS = 10000`: after 10 s without an answer the state becomes `"error"`. If the answer arrives late and it is still the most recent synchronization (`generacionCargaProgreso`) and both queries succeeded, the page recovers by itself (state `"listo"` and `renderizarTodo()`).
- **`crearEstadoCarga(tipo)`** always returns a new node; all text goes through `textContent`:
  - `cargando`: `role="status"`, "Cargando tu progreso…". The `⏳` icon is hidden and drawn as a 1.75rem CSS ring (3px border, turquoise top, `0.8s` spin) reusing `overlay-carga-trimestre-girar`; with `prefers-reduced-motion: reduce` the ring is dropped and the static `⏳` shows.
  - `error`: `role="alert"`, "No se pudo cargar tu progreso" + "Revisa tu conexión e inténtalo de nuevo." + a `.boton-secundario.estado-carga__reintentar` button "Reintentar" (44 px tall through `.boton-secundario`). Surface background, `2px` border and ⚠️ icon in `--color-error-formulario`.
  - `discreto`: one line "Progreso no disponible", no role and no button, for sections that sit next to a full notice. Printing hides the Reintentar button.
  - A node placed inside an `aria-live` region has its own `role` removed to avoid double announcements.
- **Where it shows in Trabajos.** `#aviso-progreso-trabajos` (hidden by default; same width as `.seccion`) shows the full error notice at the top. The summaries `#resumen-progreso-tareas/-actividades/-proyectos` show the compact variant (`.estado-carga--compacto`): "cargando" while loading and the discreet line on error. A single Reintentar per page. On retry the notice stays visible with "cargando" stacked over an invisible copy of the error (`.resumen-progreso__apilado` + `__reserva`) so the height does not jump, and focus returns to the new node (`enfocarTemporalmente()`) only if it was free.
- `.estado-carga` has `min-height: 4rem` (the discreet and compact variants reset it to 0).

### Anchors and focus (Etapa 3E / 3E-bis)
- **Ids.** Cards use `#tarea-…`, `#actividad-…` and `#proyecto-…`; the fixed sections are the ones in `ANCLAS_PRACTICA` (`proximas-fechas-trimestre`, `tareas`, `entrega`, `rubricas`, `actividades`, `proyectos`) plus any `<section id>` that is a direct child of `#main-content` on a Práctica page.
- **Arrive and stay.** `scroll-padding-top: var(--alto-pila-fija, …)`: `medirPilaFija()` measures where the sticky stack (group bar and breadcrumbs, only when `position: sticky`) ends and writes `--alto-pila-fija` on `<html>`; `activarToastModoDemo()` calls it after showing the Demo toast, because the toast moves the bar through `top` and the `ResizeObserver` does not see that.
- **`sostenerAnclaEnCarga()`** (direct link, `navigate`): re-places the target (`scrollIntoView({ behavior: "instant", block: "start" })`) on each body height change until the load settles (400 ms of quiet after render, `load` and fonts; 5 s cap counted from then, 20 s absolute cap).
  - **Reload and back/forward** act only on card ids and fixed sections. Cards: it opens the closed `<details>` groups and re-places only if the target is not visible (not under the bar, not below the window). Fixed sections: one check when the load settles, only if the section is not visible, because the browser's own restoration fails there.
  - **Gestures cancel it:** `wheel`, `touchstart`, `keydown`, `mousedown` stop the re-placing immediately.
  - **Focus** moves to the target only when the load ended by quiet (not by gesture or cap) and the user has not put focus elsewhere.
- **`activarAperturaPlegablesPorAncla()`**: on `hashchange` and on in-page anchor clicks (capture phase, no `preventDefault`) it opens closed ancestor `<details>`, removes the target's entry animation, re-places if needed and focuses the target.
- **Entry animation.** `quitarEntradaDeDestino()` sets `animation: none` on the target card through CSSOM when it still has the `aparecerTarjeta` animation (it starts 32 px lower and would leave the card under the bar). Other cards keep it; with reduced motion there is nothing to remove.
- **Focus.** `enfocarTemporalmente()` adds `tabindex="-1"` only while the node has focus (removed on `blur`), uses `preventScroll`, and adds no ring style: the global `--color-foco` outline applies.

### Section shortcuts (Etapa 3F)
- **Markup.** `<nav class="atajos-trabajos" aria-label="Atajos de esta página">` with `a.atajo-chip` links, placed between `.banner-trimestre` and `<main>`, in the normal flow (not fixed, not sticky). No active state: no `aria-current`, no `.nav-link--activo`.
- **Order and labels.** DOM order of each page; the six shared chips (Fechas, Tareas, Entregar, Rúbricas, Actividades, Proyectos) plus each trimester's own sections, ending in Reto (`#aplica-tus-conocimientos`).
  - Trimestre 1: Fechas, Tareas, Recuperación 3°C, Proyectos 3°E, Entregar, Rúbricas, Actividades, Proyectos, Chatbot (`#chatbot-reglas`), Reto.
  - Trimestre 2: Fechas, Tareas, Entregar, Rúbricas, Actividades, Proyectos, Burbuja (`#filtro-burbuja`), Reto.
  - Trimestre 3: Fechas, Tareas, Entregar, Rúbricas, Actividades, Proyectos, Editor (`#editor-html-css`), Reto.
- **Conditional chips.** The Recuperación 3°C and Proyectos 3°E chips start `hidden`; `renderizarRecuperacion3C()` / `renderizarProyectos3E()` show or hide them together with their section and their submenu links (same `visible` condition).
- **Hidden with the side index.** `display: none` under `(min-width: 1440px) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, the same query as `CONSULTA_ACTIVACION` in `js/indice-scroll.js` (if one changes, the other must).
- **Shape.** `min-height: 44px`, pill radius, `--color-superficie-alterna` fill, `--color-texto` text, `1px` border in `--color-texto-suave` (there is no strong-border token), `--tamano-fuente-secundario` at weight 600. One row with horizontal scroll and no visible scrollbar; the end of the row fades through `mask-image` (last 2rem) and the last chip is left cut as a hint; `scroll-padding-inline` keeps a focused chip clear of the fade. Hover (pointer devices only) switches fill to `--color-superficie` and border to `--color-texto`.
- **Focus.** `outline: 3px solid var(--color-foco)`, `outline-offset: 2px`; the container's `8px` vertical padding keeps the ring from being clipped.
- **Measured in Chrome across the 20 themes (Etapa 3F report):** text minimum 9.84:1 (bosque-calido), border minimum 4.87:1 (menta-tecnologico), focus ring minimum 3.31:1 (menta-tecnologico).

### Trimester banner on small phones (Etapa 3G)
- `.banner-trimestre` (between breadcrumbs and chips): at `max-width: 400px` the side padding drops to `0.5rem`, the gap to `0.5rem` and the icon (`.banner-trimestre__icono`) from 40 px to 24 px, to avoid a 4-line banner at 360 px.
- Its `strong` uses `--color-texto` (the old turquoise failed 4.5:1 at 13px bold in 9 themes; `--color-texto` gives 9.84–18.05:1 in the 20 per the CSS comment). It still stands out by weight and a darker tone than the paragraph (`--color-texto-suave`).

### Known open issues
- In Demo Mode at 360 px, the `#toast-modo-demo` notice takes 2 lines (about 78 px) and covers about 26 px of the group bar. Demo Mode only.
- The shortcut chips and the reload behavior of Trimestre 3 have not been tested in a browser because Trimestre 3 is locked (`TRIMESTRE_DESBLOQUEADO` = 2).
- 768 px was only checked by hand.

## Do's and Don'ts

### Do:
- **Do** keep navy (`#1B3A6B`) and turquoise (`#14B8A6`) as the only two brand hues — every other color in the system is a semantic status color with one specific job, not general decoration.
- **Do** apply **the Light-Mode Turquoise Rule**: anywhere turquoise would sit as a solid fill behind white/light text, swap to navy fill + light text in light mode.
- **Do** reserve the four status colors (`estado-completado`/`progreso`/`pendiente`/`vencido`) exclusively for progress, completion badges, and rubric-level indicators — see **the Status-Color Exclusivity Rule**.
- **Do** default to the pill shape (`border-radius: 9999px`) for buttons, tabs, and badges; reach for `8–16px` radii only for larger containers (cards, modals).
- **Do** give every hover-capable card the same signature: `translateY(-4px)` + border-color → turquoise, `0.2s ease` transition.
- **Do** reference the existing CSS custom properties (`var(--color-*)`, `var(--radio-*)`, `var(--espacio-*)`) instead of hardcoding a new hex or px value the token system already covers.

### Don't:
- **Don't** introduce a second accent hue. Turquoise is the only accent; a new "brand color" would break the two-hue identity this whole system is built on.
- **Don't** add a new elevation tier. This system is flat-by-default with one ambient shadow (**the One-Shadow Rule**); the only sanctioned exception is the dark-mode completion glow, and it's celebratory, not structural.
- **Don't** override `position` on native `<dialog>` modals — the browser's built-in centering already works, and overriding it breaks the focus-on-open scroll behavior.
- **Don't** force headings into Title Case or uppercase with `text-transform`. Sentence case is the house style; uppercase is reserved for small tag-like labels (eyebrows, priority badges).
